import {registerUserInDB, findUserByEmail, findUserWallet, createWalletTransaction, addFundsToWallet, createUserWallet } from '../models/auth.models.js';
import bcrypt from 'bcryptjs';

export const registerUser = async (req, res) => {
    const {name, email, password} = req.body;
    try {
        if(!name || !email || !password) {
            return res.status(400).json({message: 'Missing required fields'});
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const userExists = await findUserByEmail(email);
        if(userExists) {
            return res.status(400).json({message: 'User already exists'});
        }
        const result = await registerUserInDB(name, email, hashedPassword);
        console.log(result);
        const walletCreation = await createUserWallet(result.insertId);
        if(result.affectedRows > 0) {
            return res.status(201).json({message: 'User registered successfully'}, walletCreation);
        }
    } catch (error) {
        console.error('Error registering user:', error);
        return res.status(500).json({message: 'Internal server error'});
    }
};
export const loginUser = async (req, res) => {
    const {email, password} = req.body;

    try {
        if(!email || !password) {
            return res.status(400).json({message: 'Invalid email or password'});
        }
        const userExists = await findUserByEmail(email);

        if(!userExists) {
            return res.status(400).json({message: 'User does not exist'});
        }
        const isPasswordValid = await bcrypt.compare(password, userExists.password);
        if(!isPasswordValid) {
            return res.status(400).json({message: 'Invalid password'});
        }
        return res.status(200).json({message: 'Login successful', user: {id: userExists.idusers, name: userExists.name, email: userExists.email}});
    } catch (err) {
        console.log("Error while logging in: ", err.message);
        return res.status(500).json({message: 'Internal server error'});
    }

};
export const addFunds = async (req, res) => {
    const {amount} = req.body;
    const userId = req.params.id;
    
    try {
        if(!userId || !amount) {
            return res.status(400).json({message: 'Missing required fields'});
        }

        const userExists = await findUserWallet(userId);
        if(!userExists) {
            return res.status(400).json({message: "Invalid user"});
        }
        if(amount <= 0) {
            return res.status(400).json({message: 'Amount must be greater than zero'});
        }
        const transaction = await createWalletTransaction(userId, amount)
        const updateWallet = await addFundsToWallet(userId, amount);

        res.status(200).json({
            message: 'Funds added successfully',
            transactionId: transaction.insertId,
            transaction,
            updateWallet,
            updatedBalance: updateWallet.affectedRows > 0 ? 'Balance updated' : 'Failed to update balance'
        });
    } catch (error) {
        console.error('Error adding funds:', error);
        return res.status(500).json({message: 'Internal server error'});
    }
};
export const deleteUser = async (req, res) => {
    
    return res.status(501).json({message: 'Delete user functionality not implemented yet'});
};
export const transferFunds = async () => {};
export const getTransactionHistory = async () => {
    return { message: 'Transaction history retrieval not implemented yet' };
};