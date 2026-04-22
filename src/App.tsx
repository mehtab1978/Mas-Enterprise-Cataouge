/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ExternalLink, MessageCircle } from 'lucide-react';

const DOORS: { id: number; imageUrl: string; alt: string; }[] = [
  { id: 1, imageUrl: 'https://i.ibb.co/GfRQjpPc/brochure-pdf-image-003.png', alt: 'brochure-pdf-image-003' },
  { id: 2, imageUrl: 'https://i.ibb.co/h6Bq7wn/brochure-pdf-image-096.jpg', alt: 'brochure-pdf-image-096' },
  { id: 3, imageUrl: 'https://i.ibb.co/XZcg4zQm/brochure-pdf-image-002.jpg', alt: 'brochure-pdf-image-002' },
  { id: 4, imageUrl: 'https://i.ibb.co/LX3RJLvf/brochure-pdf-image-068.jpg', alt: 'brochure-pdf-image-068' },
  { id: 5, imageUrl: 'https://i.ibb.co/39ZfNgqR/brochure-pdf-image-076.jpg', alt: 'brochure-pdf-image-076' },
  { id: 6, imageUrl: 'https://i.ibb.co/Cp5FPhNv/brochure-pdf-image-082.jpg', alt: 'brochure-pdf-image-082' },
  { id: 7, imageUrl: 'https://i.ibb.co/CpHf9Fn4/brochure-pdf-image-090.png', alt: 'brochure-pdf-image-090' },
  { id: 8, imageUrl: 'https://i.ibb.co/tTB1b70Y/brochure-pdf-image-092.png', alt: 'brochure-pdf-image-092' },
  { id: 9, imageUrl: 'https://i.ibb.co/2YtLmnPG/brochure-pdf-image-093.jpg', alt: 'brochure-pdf-image-093' },
  { id: 10, imageUrl: 'https://i.ibb.co/jvpLn9JK/brochure-pdf-image-094.png', alt: 'brochure-pdf-image-094' },
  { id: 11, imageUrl: 'https://i.ibb.co/7d4dp64y/brochure-pdf-image-095.jpg', alt: 'brochure-pdf-image-095' },
  { id: 12, imageUrl: 'https://i.ibb.co/qMBFmn9K/brochure-pdf-image-037.jpg', alt: 'brochure-pdf-image-037' },
  { id: 13, imageUrl: 'https://i.ibb.co/4ZNXfZH3/brochure-pdf-image-043.png', alt: 'brochure-pdf-image-043' },
  { id: 14, imageUrl: 'https://i.ibb.co/MysXdrKK/brochure-pdf-image-020.png', alt: 'brochure-pdf-image-020' },
  { id: 15, imageUrl: 'https://i.ibb.co/0jxBSdBT/PDF1-P43-IMG1.png', alt: 'PDF1-P43-IMG1' },
  { id: 16, imageUrl: 'https://i.ibb.co/0pRHgskx/PDF1-P44-IMG1.png', alt: 'PDF1-P44-IMG1' },
  { id: 17, imageUrl: 'https://i.ibb.co/ZzvX49zJ/PDF1-P45-IMG1.png', alt: 'PDF1-P45-IMG1' },
  { id: 18, imageUrl: 'https://i.ibb.co/rr3yGWD/PDF1-P46-IMG1.png', alt: 'PDF1-P46-IMG1' },
  { id: 19, imageUrl: 'https://i.ibb.co/4ndWnQDf/PDF1-P34-IMG1.png', alt: 'PDF1-P34-IMG1' },
  { id: 20, imageUrl: 'https://i.ibb.co/NgKyTzzh/PDF1-P35-IMG1.png', alt: 'PDF1-P35-IMG1' },
  { id: 21, imageUrl: 'https://i.ibb.co/SwV0mz6F/PDF1-P36-IMG1.png', alt: 'PDF1-P36-IMG1' },
  { id: 22, imageUrl: 'https://i.ibb.co/5gc1d80F/PDF1-P37-IMG1.png', alt: 'PDF1-P37-IMG1' },
  { id: 23, imageUrl: 'https://i.ibb.co/JRn5HpXk/PDF1-P38-IMG1.png', alt: 'PDF1-P38-IMG1' },
  { id: 24, imageUrl: 'https://i.ibb.co/yck04BCv/PDF1-P39-IMG1.png', alt: 'PDF1-P39-IMG1' },
  { id: 25, imageUrl: 'https://i.ibb.co/q32p61sd/PDF1-P40-IMG1.png', alt: 'PDF1-P40-IMG1' },
  { id: 26, imageUrl: 'https://i.ibb.co/qL04rNFS/PDF1-P41-IMG1.png', alt: 'PDF1-P41-IMG1' },
  { id: 27, imageUrl: 'https://i.ibb.co/r24jdcYh/PDF1-P42-IMG1.png', alt: 'PDF1-P42-IMG1' },
  { id: 28, imageUrl: 'https://i.ibb.co/j9M4sBjG/PDF1-P24-IMG1.png', alt: 'PDF1-P24-IMG1' },
  { id: 29, imageUrl: 'https://i.ibb.co/QjhY24Hk/PDF1-P25-IMG1.png', alt: 'PDF1-P25-IMG1' },
  { id: 30, imageUrl: 'https://i.ibb.co/WvGWb619/PDF1-P26-IMG1.png', alt: 'PDF1-P26-IMG1' },
  { id: 31, imageUrl: 'https://i.ibb.co/xq6Y7ntH/PDF1-P27-IMG1.png', alt: 'PDF1-P27-IMG1' },
  { id: 32, imageUrl: 'https://i.ibb.co/3YWkJdW6/PDF1-P28-IMG1.png', alt: 'PDF1-P28-IMG1' },
  { id: 33, imageUrl: 'https://i.ibb.co/JWJkRwZ4/PDF1-P29-IMG1.png', alt: 'PDF1-P29-IMG1' },
  { id: 34, imageUrl: 'https://i.ibb.co/8n4pyN5V/PDF1-P30-IMG1.png', alt: 'PDF1-P30-IMG1' },
  { id: 35, imageUrl: 'https://i.ibb.co/9mTvkGPt/PDF1-P31-IMG1.png', alt: 'PDF1-P31-IMG1' },
  { id: 36, imageUrl: 'https://i.ibb.co/7x5F2TFn/PDF1-P32-IMG1.png', alt: 'PDF1-P32-IMG1' },
  { id: 37, imageUrl: 'https://i.ibb.co/C5RhNGPX/PDF1-P33-IMG1.png', alt: 'PDF1-P33-IMG1' },
  { id: 38, imageUrl: 'https://i.ibb.co/9HGM14QG/PDF1-P17-IMG1.png', alt: 'PDF1-P17-IMG1' },
  { id: 39, imageUrl: 'https://i.ibb.co/JwFH1JKb/PDF1-P18-IMG1.png', alt: 'PDF1-P18-IMG1' },
  { id: 40, imageUrl: 'https://i.ibb.co/6JRNWYP8/PDF1-P19-IMG1.png', alt: 'PDF1-P19-IMG1' },
  { id: 41, imageUrl: 'https://i.ibb.co/S4vqNz8f/PDF1-P20-IMG1.png', alt: 'PDF1-P20-IMG1' },
  { id: 42, imageUrl: 'https://i.ibb.co/35DfGjSC/PDF1-P21-IMG1.png', alt: 'PDF1-P21-IMG1' },
  { id: 43, imageUrl: 'https://i.ibb.co/G3H7WxSr/PDF1-P22-IMG1.png', alt: 'PDF1-P22-IMG1' },
  { id: 44, imageUrl: 'https://i.ibb.co/3brFCJH/PDF1-P23-IMG1.png', alt: 'PDF1-P23-IMG1' },
  { id: 45, imageUrl: 'https://i.ibb.co/Wp6QjphP/PDF1-P5-IMG1.png', alt: 'PDF1-P5-IMG1' },
  { id: 46, imageUrl: 'https://i.ibb.co/5WRjpprW/PDF1-P6-IMG1.png', alt: 'PDF1-P6-IMG1' },
  { id: 47, imageUrl: 'https://i.ibb.co/qMBsM5dT/PDF1-P7-IMG1.png', alt: 'PDF1-P7-IMG1' },
  { id: 48, imageUrl: 'https://i.ibb.co/3mkQ8Zgr/PDF1-P8-IMG1.png', alt: 'PDF1-P8-IMG1' },
  { id: 49, imageUrl: 'https://i.ibb.co/LhbFdzh9/PDF1-P9-IMG1.png', alt: 'PDF1-P9-IMG1' },
  { id: 50, imageUrl: 'https://i.ibb.co/HpF0XZWx/PDF1-P12-IMG1.png', alt: 'PDF1-P12-IMG1' },
  { id: 51, imageUrl: 'https://i.ibb.co/v4wXzgyT/PDF1-P14-IMG1.png', alt: 'PDF1-P14-IMG1' },
  { id: 52, imageUrl: 'https://i.ibb.co/2YnXBRvP/PDF1-P15-IMG1.png', alt: 'PDF1-P15-IMG1' },
  { id: 53, imageUrl: 'https://i.ibb.co/NdfrjTvq/PDF1-P1-IMG1.png', alt: 'PDF1-P1-IMG1' },
  { id: 54, imageUrl: 'https://i.ibb.co/RkHKtxTy/PDF1-P2-IMG1.png', alt: 'PDF1-P2-IMG1' },
  { id: 55, imageUrl: 'https://i.ibb.co/KjMQV7ft/PDF1-P3-IMG1.png', alt: 'PDF1-P3-IMG1' },
  { id: 56, imageUrl: 'https://i.ibb.co/ddHRpF7/PDF1-P4-IMG1.png', alt: 'PDF1-P4-IMG1' },
  { id: 57, imageUrl: 'https://i.ibb.co/dwRvHWqv/PDF1-P16-IMG1.png', alt: 'PDF1-P16-IMG1' },
  { id: 58, imageUrl: 'https://i.ibb.co/Lh0cMstN/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-001.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-001' },
  { id: 59, imageUrl: 'https://i.ibb.co/35V64jJZ/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-002.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-002' },
  { id: 60, imageUrl: 'https://i.ibb.co/8gRsJ83p/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-003.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-003' },
  { id: 61, imageUrl: 'https://i.ibb.co/xqLRzZ15/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-004.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-004' },
  { id: 62, imageUrl: 'https://i.ibb.co/JMTGJbd/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-005.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-005' },
  { id: 63, imageUrl: 'https://i.ibb.co/s9kQmQCv/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-006.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-006' },
  { id: 64, imageUrl: 'https://i.ibb.co/9kk99gqc/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-007.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-007' },
  { id: 65, imageUrl: 'https://i.ibb.co/S7srt66L/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-008.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-008' },
  { id: 66, imageUrl: 'https://i.ibb.co/Q3wLVTy3/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-009.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-009' },
  { id: 67, imageUrl: 'https://i.ibb.co/FL1hBSDN/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-010.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-010' },
  { id: 68, imageUrl: 'https://i.ibb.co/zV8xKyDS/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-011.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-011' },
  { id: 69, imageUrl: 'https://i.ibb.co/v4KP1HfC/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-012.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-012' },
  { id: 70, imageUrl: 'https://i.ibb.co/PvTRpVJx/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-013.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-013' },
  { id: 71, imageUrl: 'https://i.ibb.co/VYttqL52/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-014.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-014' },
  { id: 72, imageUrl: 'https://i.ibb.co/0p7sH1YD/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-015.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-015' },
  { id: 73, imageUrl: 'https://i.ibb.co/W45NxWPn/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-016.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-016' },
  { id: 74, imageUrl: 'https://i.ibb.co/d0QRY2d0/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-017.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-017' },
  { id: 75, imageUrl: 'https://i.ibb.co/Y79txLHC/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-018.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-018' },
  { id: 76, imageUrl: 'https://i.ibb.co/6RDGHQhT/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-019.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-019' },
  { id: 77, imageUrl: 'https://i.ibb.co/wrQmGfWY/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-020.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-020' },
  { id: 78, imageUrl: 'https://i.ibb.co/dwnSFHBj/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-021.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-021' },
  { id: 79, imageUrl: 'https://i.ibb.co/vxv0Y3Zr/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-022.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-022' },
  { id: 80, imageUrl: 'https://i.ibb.co/5xMkKFP9/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-023.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-023' },
  { id: 81, imageUrl: 'https://i.ibb.co/spFBBB5b/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-024.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-024' },
  { id: 82, imageUrl: 'https://i.ibb.co/23QqLGZR/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-025.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-025' },
  { id: 83, imageUrl: 'https://i.ibb.co/vx77G9Jm/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-026.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-026' },
  { id: 84, imageUrl: 'https://i.ibb.co/7NWtSTJ7/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-027.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-027' },
  { id: 85, imageUrl: 'https://i.ibb.co/9HsDTPP5/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-028.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-028' },
  { id: 86, imageUrl: 'https://i.ibb.co/J4FTmGB/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-029.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-029' },
  { id: 87, imageUrl: 'https://i.ibb.co/0yZx13jY/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-030.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-030' },
  { id: 88, imageUrl: 'https://i.ibb.co/7J1Dt6xW/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-031.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-031' },
  { id: 89, imageUrl: 'https://i.ibb.co/g56zQYN/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-032.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-032' },
  { id: 90, imageUrl: 'https://i.ibb.co/CNBC5BF/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-033.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-033' },
  { id: 91, imageUrl: 'https://i.ibb.co/9mRy140j/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-034.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-034' },
  { id: 92, imageUrl: 'https://i.ibb.co/RG7nsYbB/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-035.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-035' },
  { id: 93, imageUrl: 'https://i.ibb.co/v4VWSHZy/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-036.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-036' },
  { id: 94, imageUrl: 'https://i.ibb.co/TqmJCxFB/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-037.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-037' },
  { id: 95, imageUrl: 'https://i.ibb.co/ksGhjHnz/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-038.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-038' },
  { id: 96, imageUrl: 'https://i.ibb.co/0RwZpfdL/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-039.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-039' },
  { id: 97, imageUrl: 'https://i.ibb.co/hxnXZVsQ/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-040.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-040' },
  { id: 98, imageUrl: 'https://i.ibb.co/tMjm6JtH/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-041.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-041' },
  { id: 99, imageUrl: 'https://i.ibb.co/JWw6DTMc/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-042.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-042' },
  { id: 100, imageUrl: 'https://i.ibb.co/r2jxXM9P/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-043.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-043' },
  { id: 101, imageUrl: 'https://i.ibb.co/dwHCvFy1/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-044.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-044' },
  { id: 102, imageUrl: 'https://i.ibb.co/WvLMj6wj/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-045.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-045' },
  { id: 103, imageUrl: 'https://i.ibb.co/XfdgvLs5/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-046.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-046' },
  { id: 104, imageUrl: 'https://i.ibb.co/0yL1ZDhx/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-047.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-047' },
  { id: 105, imageUrl: 'https://i.ibb.co/Pzv8kmLY/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-048.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-048' },
  { id: 106, imageUrl: 'https://i.ibb.co/Ld0bF5Mx/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-049.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-049' },
  { id: 107, imageUrl: 'https://i.ibb.co/kYQnwJM/Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-050.jpg', alt: 'Hawaii-Steel-Door-Product-Gallery-2025-pdf-image-050' },
  { id: 108, imageUrl: 'https://i.ibb.co/JWc72Nth/brochure-pdf-image-050.png', alt: 'brochure-pdf-image-050' },
  { id: 109, imageUrl: 'https://i.ibb.co/4gR9sC3P/brochure-pdf-image-083.png', alt: 'brochure-pdf-image-083' },
  { id: 110, imageUrl: 'https://i.ibb.co/4n2L43Tx/brochure-pdf-image-097.png', alt: 'brochure-pdf-image-097' },
  { id: 111, imageUrl: 'https://i.ibb.co/QFST4V0W/brochure-pdf-image-000.png', alt: 'brochure-pdf-image-000' },
  { id: 112, imageUrl: 'https://i.ibb.co/67h4LfXb/brochure-pdf-image-041.png', alt: 'brochure-pdf-image-041' },
  { id: 113, imageUrl: 'https://i.ibb.co/wr3kyzs5/brochure-pdf-image-086.png', alt: 'brochure-pdf-image-086' },
  { id: 114, imageUrl: 'https://i.ibb.co/rfwDzYkw/brochure-pdf-image-088.png', alt: 'brochure-pdf-image-088' },
  { id: 115, imageUrl: 'https://i.ibb.co/CpCLHkLN/brochure-pdf-image-025.png', alt: 'brochure-pdf-image-025' },
  { id: 116, imageUrl: 'https://i.ibb.co/Jw8k3s3z/brochure-pdf-image-008.png', alt: 'brochure-pdf-image-008' },
  { id: 117, imageUrl: 'https://i.ibb.co/PG1781pn/brochure-pdf-image-011.png', alt: 'brochure-pdf-image-011' },
  { id: 118, imageUrl: 'https://i.ibb.co/x8g51Mny/brochure-pdf-image-066.png', alt: 'brochure-pdf-image-066' },
  { id: 119, imageUrl: 'https://i.ibb.co/zV5Hn6n8/brochure-pdf-image-070.png', alt: 'brochure-pdf-image-070' },
  { id: 120, imageUrl: 'https://i.ibb.co/zVdK67qW/brochure-pdf-image-059.png', alt: 'brochure-pdf-image-059' },
  { id: 121, imageUrl: 'https://i.ibb.co/Q3ZgRTh9/brochure-pdf-image-064.png', alt: 'brochure-pdf-image-064' },
  { id: 122, imageUrl: 'https://i.ibb.co/LX1hKwFD/brochure-pdf-image-023.png', alt: 'brochure-pdf-image-023' },
  { id: 123, imageUrl: 'https://i.ibb.co/sdgFzF7D/brochure-pdf-image-016.png', alt: 'brochure-pdf-image-016' },
  { id: 124, imageUrl: 'https://i.ibb.co/Vc3N24vC/brochure-pdf-image-080.png', alt: 'brochure-pdf-image-080' },
  { id: 125, imageUrl: 'https://i.ibb.co/JRSRwgFY/brochure-pdf-image-054.png', alt: 'brochure-pdf-image-054' },
  { id: 126, imageUrl: 'https://i.ibb.co/Mx9YyDxh/brochure-pdf-image-052.png', alt: 'brochure-pdf-image-052' },
  { id: 127, imageUrl: 'https://i.ibb.co/Mrc5Wxw/brochure-pdf-image-030.png', alt: 'brochure-pdf-image-030' },
  { id: 128, imageUrl: 'https://i.ibb.co/rRCtVG3v/brochure-pdf-image-028.png', alt: 'brochure-pdf-image-028' },
  { id: 129, imageUrl: 'https://i.ibb.co/mCh3SbJT/brochure-pdf-image-018.png', alt: 'brochure-pdf-image-018' },
  { id: 130, imageUrl: 'https://i.ibb.co/9mRT0MYQ/brochure-pdf-image-061.png', alt: 'brochure-pdf-image-061' },
  { id: 131, imageUrl: 'https://i.ibb.co/kVNT3XFX/brochure-pdf-image-039.png', alt: 'brochure-pdf-image-039' },
  { id: 132, imageUrl: 'https://i.ibb.co/npXNtzH/brochure-pdf-image-013.png', alt: 'brochure-pdf-image-013' },
  { id: 133, imageUrl: 'https://i.ibb.co/60F4Y5HB/brochure-pdf-image-048.png', alt: 'brochure-pdf-image-048' },
  { id: 134, imageUrl: 'https://i.ibb.co/21c0GfVD/brochure-pdf-image-035.png', alt: 'brochure-pdf-image-035' },
  { id: 135, imageUrl: 'https://i.ibb.co/2YPgJP32/brochure-pdf-image-033.png', alt: 'brochure-pdf-image-033' },
  { id: 136, imageUrl: 'https://i.ibb.co/gbVJVK4M/brochure-pdf-image-006.png', alt: 'brochure-pdf-image-006' },
  { id: 137, imageUrl: 'https://i.ibb.co/d08fCPRr/brochure-pdf-image-078.png', alt: 'brochure-pdf-image-078' },
  { id: 138, imageUrl: 'https://i.ibb.co/s9KvfGx3/brochure-pdf-image-046.png', alt: 'brochure-pdf-image-046' },
  { id: 139, imageUrl: 'https://i.ibb.co/gMpfK1X0/brochure-pdf-image-072.png', alt: 'brochure-pdf-image-072' },
];

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-[#1a1a1a] selection:text-[#f5f2ed]">
      {/* Header */}
      <header className="border-b border-[#1a1a1a]/10 bg-[#f5f2ed]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center bg-transparent">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center sm:text-left"
          >
            <h1 className="font-serif text-3xl sm:text-4xl tracking-wide uppercase">Mas Enterprise</h1>
            <p className="text-xs tracking-[0.2em] uppercase text-[#1a1a1a]/60 mt-1">Exclusive Door Catalouge</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 sm:mt-0 flex gap-4"
          >
           <a 
              href="https://wa.me/918296641774" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 border border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-[#f5f2ed] transition-colors duration-300 text-xs tracking-widest uppercase items-center justify-center whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contact WhatsApp: 8296641774</span>
            </a>
          </motion.div>
        </div>
      </header>

      {/* Intro Section */}
      <main className="flex-1 max-w-7xl mx-auto px-6 py-12 md:py-24 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-16 md:mb-24 flex flex-col items-center text-center max-w-2xl mx-auto"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-[#1a1a1a]/50 mb-4 block">The Collection</span>
          
          <div className="mt-2 mb-8 w-full max-w-lg mx-auto py-6 flex flex-col items-center gap-3 border-y border-[#1a1a1a]/10 bg-white/50 backdrop-blur-sm">
            <a 
              href="https://www.facebook.com/share/1B3CdKJ5L9/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xl md:text-2xl font-serif text-[#1a1a1a] uppercase tracking-wide hover:opacity-60 transition-opacity"
            >
              Site Made By Jolly Ai
            </a>
            <a 
              href="https://wa.me/919330273530"
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm md:text-base tracking-widest text-[#1a1a1a]/80 px-4 leading-relaxed text-center hover:opacity-60 transition-opacity"
            >
              WhatsApp For Getting the Best Business Growth Services
            </a>
          </div>

          <h2 className="font-serif text-4xl md:text-6xl font-light leading-tight">Masterpieces of Wood &amp; Craft</h2>
        </motion.div>

        {/* Catalogue Grid - Door Images Only */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {DOORS.filter(d => d.id > 40).map((door) => (
            <motion.div
              key={door.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="group relative"
            >
              <div className="w-full flex items-center justify-center overflow-hidden bg-white shadow-sm relative p-2">
                <img
                  src={door.imageUrl}
                  alt={door.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain transition-transform duration-1000 group-hover:scale-[1.03]"
                />
                
                {/* Solid white overlay exactly positioned to cover the 'Hawaii' text fully */}
                <div className="absolute bottom-[1%] md:bottom-[2%] left-1/2 -translate-x-1/2 bg-white px-4 py-2.5 md:py-3 z-10 w-[94%] text-center flex items-center justify-center pointer-events-none">
                  <span className="font-sans text-[10px] md:text-xs font-bold text-[#1a1a1a] uppercase tracking-[0.2em] whitespace-nowrap">
                    Mas Enterprise Steel Door
                  </span>
                </div>

                {/* Minimal Overlay for pure catalogue feel */}
                <div className="absolute inset-0 border border-[#1a1a1a]/5 z-20 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-[#1a1a1a]/10 bg-[#e8e4db] py-12 md:py-16 mt-auto">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-sm">
          <div className="text-center md:text-left">
            <h3 className="font-serif text-xl mb-1">Mas Enterprise</h3>
            <p className="text-[#1a1a1a]/60 text-xs tracking-widest uppercase block mb-4 md:mb-0">Superior Doors</p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-3 text-center md:text-right">
            <a 
              href="https://www.facebook.com/share/1B3CdKJ5L9/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-[0.15em] hover:text-[#1a1a1a]/60 transition-colors flex items-center gap-2 group"
            >
              <span>Site Made By Jolly Ai</span>
              <ExternalLink className="w-3 h-3 opacity-50 group-hover:opacity-100 transition-opacity" />
            </a>
            
            <a 
               href="https://wa.me/919330273530" 
               target="_blank" 
               rel="noopener noreferrer"
               className="text-[10px] uppercase tracking-wider text-[#1a1a1a]/70 hover:text-[#1a1a1a] transition-colors border-b border-[#1a1a1a]/20 pb-0.5"
            >
               WhatsApp For Getting the Best Business Growth Services<br className="hidden md:block" /> Ph no- 9330273530
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
