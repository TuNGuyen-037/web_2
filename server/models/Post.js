const mongoose = require('mongoose');
const User = require('./User');
const schema = mongoose.Schema;

const PostSchema = new schema({
    title:{
        type: String,
        required: true
    },
    description:{
        type: String
    },
    url:{
        type: String
    },
    status:{
        type: String,
        enum: ['To learn','Learning', 'Learned']
    },
    user:{
        type: schema.Types.ObjectId,
        ref: 'users', // Tham chiếu đến mô hình User
    
    }
})
module.exports = mongoose.model('posts', PostSchema); // Xuất mô hình Post để sử dụng trong các phần khác của ứng dụng