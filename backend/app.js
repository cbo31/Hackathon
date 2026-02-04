import express from 'express'
import prisma from './prisma.js'
import cors from 'cors'

const app = express()

app.use(cors());
app.use(express.json())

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


// --------------------  PUBLICATION D'UN POST  ----------------------------------
app.post('/api/posts', async (req, res) => {
  try {
    const { text, srcImg, userId } = req.body

    // vérifier que les données sont remplies (texte et image) et user existe:
    const authorId = Number(userId)
    if (!Number.isInteger(authorId)) {
      return res.status(400).json({ error: 'Id manquant' })
    }
    if (!text || text.trim() === '') {
      return res.status(400).json({ error: 'Texte manquant' })
    }
    if (!srcImg || srcImg.trim() === '') {
      return res.status(400).json({ error: 'Image manquante' })
    }

    // création du post
    const created = await prisma.post.create({
      data: {
        text: text.trim(),
        srcImg: srcImg.trim(),
        user_id: authorId,
      }
    })

    return res.status(201).json(created)

  } catch (err) {
    console.error(err)
    return res.status(500).json({ error: 'erreur serveur' })
  }
});





// ---------------- DONNEES EN DUR POUR L'INSTANT -----------------------------
const posts = [
  {
  post_id:1, 
  text:"Je viens de lancer une nouvelle marque de jambon les enfants regardez ! 🎉",
  user_id:1,
  user_name:"Monique Ranou",
  user_icon:"https://media.ouest-france.fr/v1/pictures/MjAyNTA4MTA2NTlhZGVkNDJmNWJjN2ZkNmEzMzlmYzg0YmRlOTQ?width=1260&height=708&focuspoint=50%2C53&cropresize=1&client_id=bpeditorial&sign=42c623b4d3eaa5126cf55b288d6575eb299b4fd62a3a7df2c96294f033850b57",
  date:"20/03/2025",
  srcImg:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS50sgw5ZO2wZKoCvZkxsbcmXAOHsw21nmlEw&s"
  },
  {
  post_id:2, 
  text:"Hey les cocos ! Je rentre tout juste de vacances, on se prévoit un apéro avec les ptis ?",
  user_id:2,
  user_name:"Jean MichMich",
  user_icon:"https://deguizeo.com/22094-large_default/perruque-et-moustache-beauf-blonds-raides.jpg",
  date:"21/03/2025",
  srcImg:"https://cdn.shopify.com/s/files/1/0786/5424/3150/files/be5a45a4-323d-4646-b7f8-009c5cfb23dc_480x480.jpg?v=1720444001"
  },
  {
  post_id:3, 
  text:"Les enfants, j'ai encore ouvert une usine ! ",
  user_id:1,
  user_name:"Monique Ranou",
  user_icon:"https://media.ouest-france.fr/v1/pictures/MjAyNTA4MTA2NTlhZGVkNDJmNWJjN2ZkNmEzMzlmYzg0YmRlOTQ?width=1260&height=708&focuspoint=50%2C53&cropresize=1&client_id=bpeditorial&sign=42c623b4d3eaa5126cf55b288d6575eb299b4fd62a3a7df2c96294f033850b57",
  date:"25/03/2025",
  srcImg:"https://images.midilibre.fr/api/v1/images/view/68b0b4ac109a22d0980c9082/large/image.jpg?v=1"
  },
  {
  post_id:4, 
  text:"Vous avez vu mes photos ?????!!!!!!!",
  user_id:2,
  user_name:"Jean MichMich",
  user_icon:"https://deguizeo.com/22094-large_default/perruque-et-moustache-beauf-blonds-raides.jpg",
  date:"25/03/2025",
  srcImg:"https://images.partir.com/VDdQQxbRdm8327Xl3mIIFVnarBM=/600x/filters:sharpen(0.3,0.3,true)/activites/thailande-activite-bateau.jpg"
  }
]

// Route pour récupérer les posts
app.get('/api/posts', (req, res) => {
  res.json(posts)
})

// Route pour récupérer les posts d'un user en particulier
app.get('/api/posts/:userId', (req, res) => {
  const userId = parseInt(req.params.userId)
  const userPosts = posts.filter(post => post.user_id === userId)
  res.json(userPosts)
})

// Route pour récupérer le nom du user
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


const PORT = process.env.PORT || 3004
app.listen(PORT, () => {
  console.log(`Server listening on port http://localhost:${PORT}`);
})