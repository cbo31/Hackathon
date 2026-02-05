import express from 'express'
import prisma from './prisma.js'
import cors from 'cors'
//import bcrypt from 'bcryptjs';
//import cookieParser from 'cookie-parser';
//import { sendMail, getRandomCode } from './utilities.mjs'

const app = express()
//const email2code = {};

app.use(cors());
app.use(express.json())
//app.use(cookieParser())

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
    res.json({ userId: user.id })
  } else {
    res.sendStatus(403);
    console.log("user : ", user)
  }
});

// --------------------  REGISTER  ----------------------------------

// Check if user is not in db yet, with a code (code not fonctional)
app.post('/api/check_register', async(req, res) => {
    const email = req.body.email.toLowerCase();
    const userList = await prisma.user.findMany({
        where : {email}
    })
    console.log('userList', userList)

    if (userList.length === 0) {   // send mail with code if user isn't in db
        /* const code = getRandomCode().toString();
        email2code[email] = code;
        await sendMail({
            to: email,
            subject:'code de vérification',
            html:`Code à entrer : ${code}`,
        });
        console.log({email2code}); */
        res.sendStatus(200);
    } else {
    //res.cookie('codeWait','code60s', {maxAge:60000});
    res.sendStatus(403); 
    }
});

// Check received code
app.post('/api/check_register_code', (req, res) => {
  const { email, code } = req.body;
  //let attempts = req.body.attempts;S
  //console.log(email2code);
  console.log(email);
  //console.log(req.cookies.codeWait);
  //console.log(attempts);
  const codeReceived = '1234';

  //if (attempts < 2) {
      //if (req.cookies.codeWait) {
          //if (code === email2code[email]) { 
          if (code === codeReceived) { 
            res.sendStatus(200);
          } else {
          //attempts ++;
          console.log("code not ok : => 1234")
          res.sendStatus(403);
          }
      //} else {
        //console.log("Time out")
        //res.sendStatus(403);
      //}
  //} else {
  //    res.sendStatus(403);
  //}
});

// Verify same passwords and add user in db
app.post('/api/check_name_password', async(req, res) => {   
  const { email, name, password1, password2 } = req.body;
  if (password1 === password2) {
      //const hashedPassword = await bcrypt.hash(password1, 4)
      await prisma.user.create({data: {
          name, 
          email, 
          //pwd : hashedPassword}});
          pwd : password1
      }});
      res.sendStatus(200);
  } else {
      res.sendStatus(403);
  }  
});


// --------------------  PUBLICATION  ----------------------------------
app.post('/api/posts', async (req, res) => {
  try {
    const { text, srcImg, userId } = req.body
    const authorId = Number(userId)
    if (!Number.isInteger(authorId)) {
      return res.status(400).json({ error: 'Id manquant' })
    }
    if (!text || text.trim() === '') {
      return res.status(400).json({ error: 'Texte manquant' })
    }
    // if (!srcImg || srcImg.trim() === '') {
    //   return res.status(400).json({ error: 'Image manquante' })
    // }

    // post creation :
    const created = await prisma.post.create({
      data: {
        text: text.trim(),
        srcImg: srcImg && srcImg.trim(),
        user_id: authorId,
      }
    })

    return res.status(201).json(created)

  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'erreur serveur' })
  }
});



// ---------------- TEMPORARY HARD-CODED DATA -----------------------------
const posts = [
  {
  id:1, 
  text:"Je viens de lancer une nouvelle marque de jambon les enfants regardez ! 🎉",
  user_id:1,
  user_name:"Monique Ranou",
  user_icon:"https://media.ouest-france.fr/v1/pictures/MjAyNTA4MTA2NTlhZGVkNDJmNWJjN2ZkNmEzMzlmYzg0YmRlOTQ?width=1260&height=708&focuspoint=50%2C53&cropresize=1&client_id=bpeditorial&sign=42c623b4d3eaa5126cf55b288d6575eb299b4fd62a3a7df2c96294f033850b57",
  createdAt: "2025-03-20T00:00:00.000Z",
  srcImg:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS50sgw5ZO2wZKoCvZkxsbcmXAOHsw21nmlEw&s"
  },
  {
  id:2, 
  text:"Hey les cocos ! Je rentre tout juste de vacances, on se prévoit un apéro avec les ptis ?",
  user_id:2,
  user_name:"Jean MichMich",
  user_icon:"https://deguizeo.com/22094-large_default/perruque-et-moustache-beauf-blonds-raides.jpg",
  createdAt: "2025-03-20T00:00:00.000Z",
  srcImg:"https://cdn.shopify.com/s/files/1/0786/5424/3150/files/be5a45a4-323d-4646-b7f8-009c5cfb23dc_480x480.jpg?v=1720444001"
  },
  {
  id:3, 
  text:"Les enfants, j'ai encore ouvert une usine ! ",
  user_id:1,
  user_name:"Monique Ranou",
  user_icon:"https://media.ouest-france.fr/v1/pictures/MjAyNTA4MTA2NTlhZGVkNDJmNWJjN2ZkNmEzMzlmYzg0YmRlOTQ?width=1260&height=708&focuspoint=50%2C53&cropresize=1&client_id=bpeditorial&sign=42c623b4d3eaa5126cf55b288d6575eb299b4fd62a3a7df2c96294f033850b57",
  createdAt: "2025-03-20T00:00:00.000Z",
  srcImg:"https://images.midilibre.fr/api/v1/images/view/68b0b4ac109a22d0980c9082/large/image.jpg?v=1"
  },
  {
  id:4, 
  text:"Vous avez vu mes photos ?????!!!!!!!",
  user_id:2,
  user_name:"Jean MichMich",
  user_icon:"https://deguizeo.com/22094-large_default/perruque-et-moustache-beauf-blonds-raides.jpg",
  createdAt: "2025-02-01T10:30:00.000Z",
  srcImg:"https://images.partir.com/VDdQQxbRdm8327Xl3mIIFVnarBM=/600x/filters:sharpen(0.3,0.3,true)/activites/thailande-activite-bateau.jpg"
  }
]

// To get all the posts
app.get('/api/posts', async(req, res) => {
  try{
    const prismaPosts = await prisma.post.findMany({
      orderBy:{createdAt:'desc'}
  })
    const allPosts = [...prismaPosts,...posts]
    res.json(allPosts)
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'server error' })
  }
})

// To get all a user posts
app.get('/api/posts/:userId', async (req, res) => {
  const userId = Number(req.params.userId)

  const userPosts = await prisma.post.findMany({
    where: { user_id: userId },
    orderBy: { createdAt: 'desc' }
  })
  res.json(userPosts)
})

// To get a user name
app.get('/api/name/:userId', async (req, res) => {
  const userId = parseInt(req.params.userId)
  const user = await prisma.user.findUnique({
        where : { id: userId },
        select: { name: true }
    })

    if (!user) {
        return res.json({ prenom: '' })
    }
    res.json(user)
})


// ---------------- LOAD EVENTS -----------------------------
app.get('/api/:userId/load_events', async (req, res) => {
  const userId = parseInt(req.params.userId);
  const userEvents = await prisma.event.findMany( { where: { user_id: userId } });

  res.json(userEvents);
});


// ---------------- SAVE NEW EVENT -----------------------------
app.post('/api/:userId/save_event', async (req, res) => {
  const { eventTitle, eventText, eventDate, eventAddress, userId } = req.body;

  const save = await prisma.event.create({
    data: {
      title: eventTitle,
      date: eventDate,
      text: eventText,
      adress: eventAddress,
      user_id: parseInt(userId),
    }
  });

  return res.sendStatus(200);

});

const PORT = process.env.PORT || 3004
app.listen(PORT, () => {
  console.log(`Server listening on port http://localhost:${PORT}`);
})


