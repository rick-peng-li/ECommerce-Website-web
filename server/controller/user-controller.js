import User from '../model/userSchema.js'

export const userLogIn = async (request, response) => {
  try {
    const { username, password } = request.body
    const user = await User.findOne({ username, password })
    
    if (user) {
      return response.status(200).json({ 
        message: `${username} login successful`,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          firstname: user.firstname,
          lastname: user.lastname
        }
      })
    } else {
      return response.status(401).json({ message: 'Invalid username or password' })
    }
  } catch (error) {
    response.status(500).json({ message: error.message })
  }
}

export const userSignUp = async (request, response) => {
  try {
    const { username, email } = request.body
    
    const existingUser = await User.findOne({ 
      $or: [{ username }, { email }] 
    })
    
    if (existingUser) {
      return response.status(409).json({ 
        message: 'Username or email already exists' 
      })
    }
    
    const newUser = new User(request.body)
    await newUser.save()
    
    response.status(201).json({ 
      message: 'User created successfully',
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email
      }
    })
  } catch (error) {
    response.status(500).json({ message: error.message })
  }
}
