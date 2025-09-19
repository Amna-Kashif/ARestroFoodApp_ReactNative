import mongoose from "mongoose";

const UserSchema = mongoose.Schema({
    name: String,
    email: {type: String, unique: true},
    mobile: String,
    password: String
})

const UserModel = new mongoose.model('userInfo', UserSchema);

export default UserModel



