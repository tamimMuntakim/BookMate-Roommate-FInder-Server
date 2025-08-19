require("dotenv").config();
const express = require('express');
const app = express();
const cors = require("cors");
const port = process.env.PORT || 3000;
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const uri = `mongodb+srv://${process.env.DB_user}:${process.env.DB_password}@cluster0.bqibumc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

app.use(cors());
app.use(express.json());

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // await client.connect();
        const roommatesCollection = client.db("bookmatedb").collection("roommates");

        app.post('/roommates', async (req, res) => {
            const newRoommate = req.body;
            const result = await roommatesCollection.insertOne(newRoommate);
            res.send(result);
        })

        app.get('/roommates', async (req, res) => {
            const cursor = roommatesCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        })

        app.get('/roommates/:id', async (req, res) => {
            const id = req.params.id;
            const query = {
                _id: new ObjectId(id),
            };
            const result = await roommatesCollection.findOne(query);
            res.send(result);
        })

        app.put('/roommates/:id', async (req, res) => {
            const id = req.params.id;
            const updatedPost = req.body;
            const filter = {
                _id: new ObjectId(id)
            };
            const option = { upsert: true };
            const updatedDoc = {
                $set: updatedPost,
            };
            const result = await roommatesCollection.updateOne(
                filter,
                updatedDoc,
                option
            );
            res.send(result);
        })

        app.patch('/roommates/:id', async (req, res) => {
            const id = req.params.id;
            const newLikeCount = req.body;
            const filter = {
                _id: new ObjectId(id)
            };
            const option = { upsert: true };
            const updatedDoc = {
                $set: newLikeCount,
            };
            const result = await roommatesCollection.updateOne(
                filter,
                updatedDoc,
                option
            );
            res.send(result);
        })

        app.delete("/roommates/:id", async (req, res) => {
            const id = req.params.id;
            const query = { _id: new ObjectId(id) };
            const result = await roommatesCollection.deleteOne(query);
            res.send(result);
        });

    } finally {
        // await client.close();
    }
}
run().catch(console.dir);

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`BookMate Server listening on port ${port}`)
})
