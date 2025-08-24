const express = require('express');
const app = express();
const PORT = 6521;
app.use(express.json());

const postRoute = require("./route/postRouter");
const likeRoute =nrequire('./route/likesRouter')
app.use(postRoute)
app.use(likeRoute)

app.listen(PORT, () => {
    console.log(`App is running on PORT ${PORT}`);
});

