// //db calls

import User from './schema.ts'

// import User from './schema'

// import User from "./schema"

// const createuser =async(params)=>{
//     // User({params})
//     // User.save();
// }
export const findUserByEmail = async (email: string) => {
    const user = await User.findOne({ email }).exec()
    return user ? user : null
}
