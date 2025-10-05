import express, {json} from "express"; //dependencies
import { Sequelize, DataTypes } from "sequelize";
import multer, { diskStorage } from "multer";
import { parse, extname } from "path";
import cors from "cors";
import bcrypt from 'bcrypt';
import dotenv from "dotenv";
dotenv.config();
const app = express();
const port = process.env.PORT || 4000;

const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;
import jwt from "jsonwebtoken";

app.use(json()); //request passed through json
app.use(cors()); //connect express app to port


// 1. Connect to MySQL (Sequalize)
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
   {
  host: process.env.DB_HOST,
  dialect: process.env.DB_DIALECT,
});

// Test DB connection safely
async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log("✅ Connected to MySQL with Sequelize!");
    await sequelize.sync();
    console.log("✅ Database & tables created!");
  } catch (err) {
    console.error("❌ Unable to connect to MySQL. Please make sure MySQL/XAMPP is running.");
    console.error("Error details:", err.message);
  }
}

connectDB();

//API Creation

app.get("/", (req, res)=>{
    res.send("Express App is Running")
})

//Image Storage Engine
const storage = diskStorage({
    destination: './upload/images',
    filename: (req, file, cb) => {
    const originalName = parse(file.originalname).name; // original filename without extension
    const ext = extname(file.originalname);            // extension
    cb(null, `${file.fieldname}_${originalName}_${Date.now()}${ext}`);
}
})

const upload = multer({storage:storage})

//Creating upload Endpoint of Images

//Serve images statically
app.use('/images', express.static('upload/images'));

//upload endpoint
app.post("/upload", upload.single('product'), (req, res)=>{
    res.json({
        success: 1,
        image_url: `${process.env.BASE_URL}/images/${req.file.filename}`
    })
})

// //Schema for Creating Products
// const Product = mongoose.model("Product", {
//     id: {
//         type: Number,
//         required: true,
//     },
//     name: {
//         type: String,
//         required: true,
//     },
//     image: {
//         type: String,
//         required: true,
//     },
//     category: {
//         type: String,
//         required: true,
//     },
//     new_price: {
//         type: Number,
//         required: true,
//     },
//     old_price: {
//         type: Number,
//         required: true,
//     },
//     date: {
//         type: Date,
//         default: Date.now(),
//     },
//     available: {
//         type: Boolean,
//         default: true,
//     }
// })

// 2. Define Product Model (Schema)
const Product = sequelize.define("Product", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,   // auto increment id
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  image: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  new_price: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  old_price: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  date: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW,
  },
  available: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
});

// 3. Sync Database
sequelize.sync().then(() => {
  console.log("✅ Database & tables created!");
});


// 4. Routes to add Product
app.post("/addproduct", async (req, res) => {
  try {
    const product = await Product.create({
      name: req.body.name,
      image: req.body.image,
      category: req.body.category,
      new_price: req.body.new_price,
      old_price: req.body.old_price,
    });

    res.json({
      success: true,
      id: product.id,
      name: product.name,
    });
  } catch (err) {
    console.error("❌ Error saving product:", err);
    res.status(500).json({ success: false, error: "Failed to save product" });
  }
});


// Delete Product API
app.post('/removeproduct', async (req, res) => {
    try {
        const deleted = await Product.destroy({
        where: { id: req.body.id }   // condition for delete
        });

        if (deleted) {
        console.log("Removed product with ID:", req.body.id);
        res.json({
            success: true,
            id: req.body.id
        });
        } else {
        res.json({
            success: false,
            message: "Product not found"
        });
        }

    } catch (err) {
        console.error("❌ Error deleting product:", err);
        res.status(500).json({ success: false, error: "Failed to delete product" });
    }
    });

// GET all Products API
app.get('/allproducts', async (req, res) => {
  try {
    const products = await Product.findAll({
      order: [['id', 'DESC']] // optional: newest first
    });

    console.log("✅ All Products Fetched");
    res.json({
      success: true,
      count: products.length,
      products
    });
  } catch (err) {
    console.error("❌ Error fetching products:", err);
    res.status(500).json({
      success: false,
      error: "Failed to fetch products"
    });
  }
});

//////////////////////////////////////////////////////////
//Schema for User model
// 2. Define Product Model (Schema)
const Users = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,   // auto increment id
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true, //ensures unique email
    validate: {
      isEmail: true, //Checks valid email format
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cart_data: {
    type: DataTypes.JSON,
    defaultValue: {},
  },
  phone_number: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      is: /^[0-9+\-_() ]+$/i, //allow digits, + -, ()
    },
  },
  date: {
    type: DataTypes.DATE,
    defaultValue: Sequelize.NOW,
  },
},
{
    timestamps: true, // adds createdAt & updatedAt
    indexes: [{ unique: true, fields: ["email"] }], // index for faster lookup
    hooks: {
      beforeCreate: async (user) => {
        if (user.password) {
          user.password = await bcrypt.hash(user.password, saltRounds);
        }
      },
      beforeUpdate: async (user) => {
        if (user.changed("password")) {
          user.password = await bcrypt.hash(user.password, saltRounds);
        }
      },
    },
  }
);

//Checing Password
Users.prototype.isValidPassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

/////////////////////////////////////////

//Creating Endpoint/API to Register User

/////////////////////////////////////////
app.post('/signup', async (req,res)=>{
try {
  //Check Existing User
  let check = await Users.findOne({ where: {email: req.body.email } }); //check existing email
  if (check) {
    return res.status(400).json({success:false, errors: "User already exists with this email!"});
  }

  //Initialize cart
  let cart = {};
  // for (let i = 0; i<300; i++){
  //   cart[i] = 0;
  // }

  //Create User
  const user = await Users.create({
    name: req.body.username,
    email: req.body.email,
    password: req.body.password,
    cart_data: cart,
    phone_number: req.body.phone_number,
  })

 // Issue JWT
    const data = { user: { id: user.id } };
    const token = jwt.sign(data, process.env.JWT_SECRET, {expiresIn: '1h',});
    
//Respond with success and token
    res.json({success: true, token});

} catch(err){
      console.error("❌ Signup error:", err);
    res.status(500).json({ success: false, error: "Internal server error" });
}
  });

//////////////////////////////////////////////

//Endpoint/API for User Login

//////////////////////////////////////////////
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await Users.findOne({ where: { email } });

    if (!user) {
      return res.json({ success: false, errors: "Wrong Email Id" });
    }

    const valid = await user.isValidPassword(password);
    if (!valid) {
      return res.json({ success: false, errors: "Wrong Password" });
    }

    const token = jwt.sign({ user: { id: user.id } }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ success: true, token });

  } catch (err) {
    console.error("❌ Login error:", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
});

///////////////////////////////////////

// API/EndPoint for New Collection

//////////////////////////////////////

app.get('/newcollection', async(req,res)=>{
  let products = await Product.findAll({});
  let newCollection = products.slice(1).slice(-8);
  console.log("NewCollection Fetched");
  res.send(newCollection);
})

//////////////////////////////////////

//API/EndPoint for Polular Cakes

/////////////////////////////////////
app.get('/popularcake', async(req,res)=>{
  let products = await Product.findAll({where:{category:"cake"}});
  let popularCake = products.slice(0,4);
  console.log("Popular Cake Fetched");
  res.send(popularCake);

})

//middleware to fetch user
  const fetchUser = async (req, res, next)=>{
    const token = req.header('auth-token');
    if(!token){
      res.status(401).send({err: "Please authenticate using valid token"})
    } else {
      try{
        const data = jwt.verify(token, process.env.JWT_SECRET);
        req.user = data.user;
        next();
      } catch(err){
        res.status(401).send({err:"Please authenticate using a valid token"})
      }
    }
  }

///////////////////////////////////

//API/Endpoint for Add to Cart

//////////////////////////////////

app.post('/addtocart', fetchUser, async (req, res) => {
  try {
    const userId = req.user.id;
    const itemId = req.body.itemId;
    console.log(userId, itemId)
    // Fetch user by primary key (Sequelize)
    let userData = await Users.findByPk(userId);
    if (!userData) return res.status(404).json({ error: "User not found" });

    let cart = userData.cart_data || {};

    if(typeof cart === "string"){
      try{
      cart = JSON.parse(cart);
      } catch (err){
        cart = {};
      }
    }
    // Increment cart_data for this item
    
    cart[itemId] = (cart[itemId] || 0) + 1;

    // Save updated cart
    
    await userData.update({ cart_data: cart });

    res.json({ success: true, cart_data: cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Server error" });
  }
});


/////////////////////////////////////////
//// Endpoint/API to remove product from cart data
////////////////////////////////////////
app.post('/removefromcart', fetchUser, async(req, res)=>{
    try {
    const userId = req.user.id;
    const itemId = req.body.itemId;
    console.log(userId, itemId)
    // Fetch user by primary key (Sequelize)
    let userData = await Users.findByPk(userId);
    if (!userData) return res.status(404).json({ error: "User not found" });

    let cart = userData.cart_data || {};
    if(typeof cart === "string"){
      try{
      cart = JSON.parse(cart);
      } catch (err){
        cart - {};
      }
    }
    // Decrement cart_data for this item
    if(cart[itemId]>0)
    cart[itemId] = (cart[itemId]) - 1;

    // Save updated cart
    
    await userData.update({ cart_data: cart });

    res.json({ success: true, cart_data: cart });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Server error" });
  }
})

//Endpoint for CartData
app.post('/getcart', fetchUser, async (req, res) => {
  try {
    console.log("GetCart");
    const userId = req.user.id;

    // Fetch user by primary key
    const userData = await Users.findByPk(userId);

    if (!userData) {
      return res.status(404).json({ error: "User not found" });
    }

    // Return cart_data
    res.json({ success: true, cart_data: userData.cart_data });
  } catch (err) {
    console.error("❌ Error fetching cart:", err);
    res.status(500).json({ success: false, error: "Server error" });
  }
});

app.listen(port, (err)=>{
    if(!err){
        console.log("Server Running on Port" + port)
    }else{
        console.log("Error :" + err)
    }
})