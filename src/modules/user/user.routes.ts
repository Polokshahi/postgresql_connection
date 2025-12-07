import express, { Request, Response } from 'express';
import { userController } from './user.controller';
import auth from '../../middleware/auth';
import logger from '../../middleware/logger';


const router = express.Router();

router.post('/', userController.createUser);


router.get('/', logger, auth('admin'), userController.getUser);

router.get('/:id', userController.singleUser);

router.put('/:id', userController.putSingleUser);

router.delete('/:id', userController.deleteUser);





export const userRoutes = router;