const mongoose = require("mongoose");
//const passportLocalMongoose = require("passport-local-mongoose");

const {userSchema} = require("../schemas/UserSchema");

const UserModel = mongoose.model("User", userSchema);

module.exports = {UserModel};