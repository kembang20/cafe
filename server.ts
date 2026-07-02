import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const port = 3000;

// Konfigurasi ini penting agar server tidak menolak gambar yang ukurannya agak besar
app.use(cors());
app.use(express.json({ limit: '10mb' })); 

// Database Menu
let menus = [
  { id: 1, name: 'Cappuccino', price: 38000, category: 'Coffee', img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=300' }
];

// 1. GET: Mengambil daftar menu
app.get('/api/menus', (req: Request, res: Response) => {
  res.json(menus);
});

// 2. POST: Menambah produk baru (Support Base64 Image)
app.post('/api/add-menu', (req: Request, res: Response) => {
  const { name, price, category, img } = req.body;
  
  const newMenu = {
    id: menus.length + 1,
    name,
    price: Number(price),
    category,
    img: img // Base64 string langsung disimpan di sini
  };
  
  menus.push(newMenu);
  res.json({ message: "Produk berhasil ditambahkan!", menu: newMenu });
});

app.listen(port, () => console.log(`Server berjalan di http://localhost:${port}`));