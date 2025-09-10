import express from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

//Api 1
app.get("/", (req, res) => {
  res.json({ status: "Success" });
});

//Api 2
const products = [
  {
    id: 1,
    name: "Iphone 17",
    price: 2000,
  },
  {
    id: 2,
    name: "Iphone 16",
    price: 1000,
  },
  {
    id: 3,
    name: "Samsung A10",
    price: 1000,
  },
];
app.get("/products", authenToken, (req, res) => {
  res.json({ status: "Success", data: products });
});

//Middleware
function authenToken(req, res, next) {
  const authorizationHeader = req.headers["authorization"];
  // "Bearer [token]"
  try {
    const token = authorizationHeader.split(" ")[1];
    if (!token) res.sendStatus(401);
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, data) => {
      console.log(err, data);
      if (err) res.sendStatus(403);
      next();
    });
  } catch (error) {
    res.sendStatus(401);
  }
}

//Api3
app.post("/login", (req, res) => {
  //login success
  //Generate jwt token
  //{username: 'Test'}
  const data = req.body;
  const accessToken = jwt.sign(data, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: "30s",
  });
  res.json({ status: "Success", accessToken });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
