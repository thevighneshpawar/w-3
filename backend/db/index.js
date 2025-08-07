import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    console.log(process.env.MONGODB_URI, 'MONGODB URI')

    const connectionInstance = await mongoose.connect(
      `${process.env.MONGODB_URI}`
    )
    console.log(`\n MongoDB connected !! DB HOSt : 
        ${connectionInstance.connection.host}`)
  } catch (error) {
    console.log('MONGODB CONNECTION EROOR', error)
    process.exit(1)
  }
}

export default connectDB
