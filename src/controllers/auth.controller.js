import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import { generateToken } from '../helpers/jwt.js';
import { config } from '../config/index.js';

const client = new PrismaClient();
export const AuthController = {

  loginUser: async (req, res, next) => {
    try {
      const { email, password } = req.validatedData;
      const newUser = await client.client.findUnique({ where: { email } });
      if (!newUser) {
        return res
          .status(404)
          .json({ success: false, message: `INVALID EMAIL OR PASSWORD` });
      }
      const PasswordCheck = await bcrypt.compare(password, newUser.password);
      if (!PasswordCheck) {
        return res
          .status(404)
          .json({ success: false, message: `INVALID EMAIL OR PASSWORD` });
      }
      const accessPayload = {id: newUser.id, role: newUser.role, email: newUser.email }
      const accessToken = await generateToken(accessPayload, config.jwt.accessSecret, '7d')
      const refreshPayload = {id: newUser.id, role: newUser.role, email: newUser.email}
      const refreshToken = await generateToken(refreshPayload, config.jwt.refreshSecret, '30d')
      return res.status(200).json({
        success: true,
        message: `CONGRATULATIONS, SUCCESSFULLY LOGGED IN!`,
        tokens: { accessToken, refreshToken },
      });
    } catch (error) {
      next(error);
      throw new Error(error.message);
    }
  },
  
  registerUser: async (req, res, next) => {
    try {
      const {email} = req.validatedData
      const checkEmail = await client.client.findUnique({where: {email}})
      if(checkEmail){
        return res.status(400).json({success: false,  message: `THIS EMAIL ALREADY EXISTS!`})
      }
      const newUser = await client.client.create({data: req.validatedData})
      newUser.password = bcrypt.hash(req.validatedData.password, 10)
      newUser.save()
      delete newUser.password
      return res.status(201).json({success: true, message: `SUCCESSFULLY CREATED THE DATA!`, data: newUser})
    } catch (error) {
      next(error);
      throw new Error(error.message);
    }
  },
  loginAdmin: async (req, res, next) => {
    try {
      const email = req.validatedData;
      const newAdmin = await client.admin.findUnique({ where: { email } });
      if (!newAdmin) {
      }
    } catch (error) {
      next(error);
      throw new Error(error.message);
    }
  },
  registerAdmin: async (req, res, next) => {
    try {
    } catch (error) {
      next(error);
      throw new Error(error.message);
    }
  },
  logout: async (req, res, next) => {
    try {
    } catch (error) {
      next(error);
      throw new Error(error.message);
    }
  },
  profile: async (req, res, next) => {},
};
