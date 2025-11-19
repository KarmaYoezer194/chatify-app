import express from 'express';

const router = express.Router();

router.get('/send', (_,res)=> {
     res.send("send message endpoint")
})

export default router;