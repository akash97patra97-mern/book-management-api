import { Router } from 'express';
import multer from 'multer';
import * as bookController from '../controller/bookController';

const router = Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', bookController.getBooks);
router.get('/:id', bookController.getBook);
router.post('/', bookController.createBook);
router.put('/:id', bookController.updateBook);
router.delete('/:id', bookController.deleteBook);

// Import endpoint
router.post('/import', upload.single('file'), bookController.importBooks);

export default router;