import mongoose from 'mongoose'

const Connection = async (username, password) => {
  const LOCAL_URL = 'mongodb://localhost:27017/ECOMMERCE'
  
  try {
    await mongoose.connect(LOCAL_URL)
    console.log('Database Connected Successfully to Local MongoDB')
  } catch (error) {
    console.log('Local MongoDB connection failed:', error.message)
    console.log('Trying Atlas connection...')
    const ATLAS_URL = `mongodb://${username}:${password}@ecommerce-web-shard-00-00.wnaj9.mongodb.net:27017,ecommerce-web-shard-00-01.wnaj9.mongodb.net:27017,ecommerce-web-shard-00-02.wnaj9.mongodb.net:27017/ECOMMERCE?ssl=true&replicaSet=atlas-sjmqa0-shard-0&authSource=admin&retryWrites=true&w=majority`
    try {
      await mongoose.connect(ATLAS_URL)
      console.log('Database Connected Successfully to Atlas')
    } catch (atlasError) {
      console.log('Atlas connection failed:', atlasError.message)
      console.log('Please make sure MongoDB is running locally or check your Atlas credentials')
      process.exit(1)
    }
  }
}

export default Connection
