export interface RoomListing {
  id: number;
  slot: string;
  name: string;
  district: string;
  postcode: string;
  size: string;
  price: number;
  decRate?: number;
  img: string;
  url: string;
}

// Five distinct Vienna districts from the verified December 2026 Wohna shortlist.
export const ROOMS: RoomListing[] = [
  {
    id: 0,
    slot: "ROOM 01",
    name: "Hilschergasse R2 #218",
    district: "District 12",
    postcode: "1120",
    size: "11 m²",
    price: 649,
    decRate: 550,
    img: "img/room-0.webp",
    url: "https://www.wohna.eu/property/a322abf6-1c58-49cb-9897-66fe2fc85c37",
  },
  {
    id: 1,
    slot: "ROOM 02",
    name: "Untere R2 #80",
    district: "District 02",
    postcode: "1020",
    size: "10 m²",
    price: 689,
    decRate: 550,
    img: "img/room-1.webp",
    url: "https://www.wohna.eu/property/28eaf27c-e0b6-489b-ae2a-780c7333b032",
  },
  {
    id: 3,
    slot: "ROOM 03",
    name: "Bäuerlegasse R3 #112",
    district: "District 20",
    postcode: "1200",
    size: "12 m²",
    price: 599,
    img: "img/room-3.webp",
    url: "https://www.wohna.eu/property/636d55a7-a62d-461b-a22e-6905d517cf1b",
  },
  {
    id: 4,
    slot: "ROOM 04",
    name: "Bennogasse R5 #155",
    district: "District 08",
    postcode: "1080",
    size: "19 m²",
    price: 699,
    decRate: 550,
    img: "img/room-4.webp",
    url: "https://www.wohna.eu/property/db9614a1-38b5-4889-97b1-3a93656921d5",
  },
  {
    id: 5,
    slot: "ROOM 05",
    name: "Laxenburgerstrasse Z2",
    district: "District 10",
    postcode: "1100",
    size: "7 m²",
    price: 599,
    img: "img/room-5.webp",
    url: "https://www.wohna.eu/property/95bba7c4-a298-f71e-deb5-1097acb46f3f",
  },
];
