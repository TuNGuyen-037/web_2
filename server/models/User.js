const mongoose = require('mongoose');
const schema = mongoose.Schema;

const userSchema = new schema({
    username:{
        type:String,
        required:true,
        unique:true // Đảm bảo tên người dùng là duy nhất
    },
    password:{
        type:String,
        required:true
    },
    createAt:{
        type:Date,
        default:Date.now // Tự động gán ngày tạo
    }
});
module.exports = mongoose.model('users', userSchema); // Xuất mô hình User để sử dụng trong các phần khác của ứng dụng