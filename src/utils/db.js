const DB_NAME = 'NetflixCloneDB'
const STORE_NAME = 'users'

// Hash password using browser's built-in crypto API
const hashPassword = async (password) => {
  const encoder = new TextEncoder()
  const data = encoder.encode(password)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  const hashHex = hashArray.map(byte => byte.toString(16).padStart(2, '0')).join('')
  return hashHex
}

// Initialize IndexedDB database
export const initDB = () => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1)
    
    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)
    
    // Create object store if it doesn't exist
    request.onupgradeneeded = (event) => {
      const db = event.target.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const objectStore = db.createObjectStore(STORE_NAME, { keyPath: 'user_id' })
        objectStore.createIndex('username', 'username', { unique: true })
      }
    }
  })
}

// Register a new user
export const registerUser = async (userData) => {
  const db = await initDB()
  const hashedPassword = await hashPassword(userData.password)
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readwrite')
    const store = transaction.objectStore(STORE_NAME)
    
    const user = {
      user_id: userData.user_id,
      username: userData.username,
      password: hashedPassword,
      email: userData.email,
      phone: userData.phone
    }
    
    const request = store.add(user)
    
    request.onsuccess = () => resolve({ success: true })
    request.onerror = () => reject({ success: false, error: 'User already exists' })
  })
}

// Login user with credentials
export const loginUser = async (username, password) => {
  const db = await initDB()
  const hashedPassword = await hashPassword(password)
  
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([STORE_NAME], 'readonly')
    const store = transaction.objectStore(STORE_NAME)
    const index = store.index('username')
    const request = index.get(username)
    
    request.onsuccess = () => {
      const user = request.result
      
      if (!user) {
        reject({ success: false, error: 'User not found' })
        return
      }
      
      // Verify password
      const isValid = user.password === hashedPassword
      
      if (isValid) {
        resolve({ 
          success: true, 
          user: { 
            username: user.username, 
            user_id: user.user_id 
          } 
        })
      } else {
        reject({ success: false, error: 'Invalid password' })
      }
    }
    
    request.onerror = () => reject({ success: false, error: 'Database error' })
  })
}
