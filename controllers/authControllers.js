const db  = require("../config/db");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const SECRETE_KEY = process.env.JWT_SECRET


//  Register User

exports.registerUser = async (req,res) => {
    const {name, email, password} = req.body;

   
    if(!name || !email || !password) {
        return res.status(400).json({
            success:false,
            message:'All Fiels Required'
        })
    }

    const hashedPassword =  await bcrypt.hash(password, 10);

    db.query(
        'INSERT INTO users (name, email, password) VALUES ( ? , ? , ?)',
        [name, email, hashedPassword ],
        (err) => {
            if(err) {
                return res.status(500).json({success:false, message:'User alreday existes or error'})
            }

            res.json({success:true, message:'User regsitered Successfully'})
        }
    )

}


// Login User

exports.loginUser = (req, res) => {
    const {email, password} = req.body;
    
    db.query(`SELECT * FROM users WHERE email = ? `, [email], async(err, result) => {
        if(err || result.length === 0) {
            return res.status(400).json({success:false, message:'Invalide Credetials'});
        }
        const user = result[0];
        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.status(400).json({success:false, message:'Invalid Password'})
        }


        const token = jwt.sign(
            {id:user.id, email:user.email},
            SECRETE_KEY,
            {expiresIn:'1d'}
        );

        res.json({
            success:true,
            message:`Login Successful`,
            token,
        });
    });

};
