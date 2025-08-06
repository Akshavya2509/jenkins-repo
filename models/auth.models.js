import { db } from '../config/db.js';
import bcrypt from 'bcrypt';

export const registerUserInDB = async (name, email, hashedPassword) => {
    const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
    const [result] = await db.execute(query, [name, email, hashedPassword]);
    return result;
}

export const findUserByEmail = async (email) => {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await db.query(query, [email]);
    return rows[0];
}

export const findUserWallet = async (userId) => {
    const query = 'SELECT * FROM wallets WHERE user_id = ?';
    const [rows] = await db.query(query, [userId]);
    return rows[0];
}

export const addFundsToWallet = async (user_id, amount) => {
    const query = 'UPDATE wallets SET balance = balance + ? where user_id = ?';
    const [result] = await db.query(query, [amount, user_id]);

    return result;
}
export const createWalletTransaction = async (user_id, amount) => {
    const query = 'INSERT INTO transactions (sender_id, reciever_id, amount, type, timestamp) VALUES (?, ?, ?, "add_funds", NOW())';
    const [result] = await db.query(query, [user_id, user_id, amount]);
    return result;
}

export const createUserWallet = async (userId) => {
    const query = 'INSERT INTO wallets (user_id, balance, last_updated) VALUES (?, 0, NOW())';
    const [result] = await db.query(query, [userId]);
    return result;
}