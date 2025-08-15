import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
    {
        email:{
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true
        },
        password:{
            type: String,
            required: true,
            minlength: 6
        },
        username:{
            type: String,
            required: true,
            trim: true
        },
        isAdmin:{
            type: Boolean,
    },
}, {versionKey: false, collection: 'usuarios', timestamps: true});

// Método de instância para comparar senhas
// Adiciona um método ao esquema do usuário para verificar a senha de login
userSchema.methods.comparePassword = async function(password) {
    return await bcrypt.compare(password, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;