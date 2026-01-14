import express from 'express'
import prisma from './prisma.js'

const app = express()

app.use(express.json());

// --------------------  LOGIN  ----------------------------------
// Check if user is in db
app.post('/api/check_signin', async(req, res) => {
  const { email } = req.body;
  const user = await prisma.user.findUnique( 
    { where: { email },
      select: {id: true },
    });
  
  if ( user ) {
    //res.sendStatus(200);
    res.json({userId: user.id})
  } else {
    res.sendStatus(403);
    console.log("user : ", user)
  }
  

});


const PORT = process.env.PORT || 3004
app.listen(PORT, () => {
  console.log(`Server listening on port http://localhost:${PORT}`);
})