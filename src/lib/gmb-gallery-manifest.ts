export type GmbCategoryKey =
  | "rooms"
  | "exterior"
  | "food-and-drink"
  | "by-owner"
  | "from-visitors"
  | "general";

export interface GmbCategoryPhoto {
  id: string;
  src: string;
  category: GmbCategoryKey;
  label: string;
  filename: string;
  sizeBytes: number;
}

export const GMB_CATEGORY_COUNTS: Record<GmbCategoryKey, number> = {
  "rooms": 60,
  "exterior": 128,
  "food-and-drink": 4,
  "by-owner": 1,
  "from-visitors": 61,
  "general": 15
};

export const GMB_CATEGORY_PHOTOS: Record<GmbCategoryKey, GmbCategoryPhoto[]> = {
  "rooms": [
    {
      "id": "room-01",
      "src": "/images/rooms/room-01.jpg",
      "category": "rooms",
      "label": "Guest Room 01",
      "filename": "room-01.jpg",
      "sizeBytes": 311211
    },
    {
      "id": "room-02",
      "src": "/images/rooms/room-02.jpg",
      "category": "rooms",
      "label": "Guest Room 02",
      "filename": "room-02.jpg",
      "sizeBytes": 351971
    },
    {
      "id": "room-03",
      "src": "/images/rooms/room-03.jpg",
      "category": "rooms",
      "label": "Guest Room 03",
      "filename": "room-03.jpg",
      "sizeBytes": 30255
    },
    {
      "id": "room-04",
      "src": "/images/rooms/room-04.jpg",
      "category": "rooms",
      "label": "Guest Room 04",
      "filename": "room-04.jpg",
      "sizeBytes": 377045
    },
    {
      "id": "room-05",
      "src": "/images/rooms/room-05.jpg",
      "category": "rooms",
      "label": "Guest Room 05",
      "filename": "room-05.jpg",
      "sizeBytes": 192238
    },
    {
      "id": "room-06",
      "src": "/images/rooms/room-06.jpg",
      "category": "rooms",
      "label": "Guest Room 06",
      "filename": "room-06.jpg",
      "sizeBytes": 35830
    },
    {
      "id": "room-07",
      "src": "/images/rooms/room-07.jpg",
      "category": "rooms",
      "label": "Guest Room 07",
      "filename": "room-07.jpg",
      "sizeBytes": 31400
    },
    {
      "id": "room-08",
      "src": "/images/rooms/room-08.jpg",
      "category": "rooms",
      "label": "Guest Room 08",
      "filename": "room-08.jpg",
      "sizeBytes": 32005
    },
    {
      "id": "room-09",
      "src": "/images/rooms/room-09.jpg",
      "category": "rooms",
      "label": "Guest Room 09",
      "filename": "room-09.jpg",
      "sizeBytes": 32773
    },
    {
      "id": "room-10",
      "src": "/images/rooms/room-10.jpg",
      "category": "rooms",
      "label": "Guest Room 10",
      "filename": "room-10.jpg",
      "sizeBytes": 400750
    },
    {
      "id": "room-11",
      "src": "/images/rooms/room-11.jpg",
      "category": "rooms",
      "label": "Guest Room 11",
      "filename": "room-11.jpg",
      "sizeBytes": 478968
    },
    {
      "id": "room-12",
      "src": "/images/rooms/room-12.jpg",
      "category": "rooms",
      "label": "Guest Room 12",
      "filename": "room-12.jpg",
      "sizeBytes": 418825
    },
    {
      "id": "room-13",
      "src": "/images/rooms/room-13.jpg",
      "category": "rooms",
      "label": "Guest Room 13",
      "filename": "room-13.jpg",
      "sizeBytes": 295650
    },
    {
      "id": "room-14",
      "src": "/images/rooms/room-14.jpg",
      "category": "rooms",
      "label": "Guest Room 14",
      "filename": "room-14.jpg",
      "sizeBytes": 417053
    },
    {
      "id": "room-15",
      "src": "/images/rooms/room-15.jpg",
      "category": "rooms",
      "label": "Guest Room 15",
      "filename": "room-15.jpg",
      "sizeBytes": 378145
    },
    {
      "id": "room-16",
      "src": "/images/rooms/room-16.jpg",
      "category": "rooms",
      "label": "Guest Room 16",
      "filename": "room-16.jpg",
      "sizeBytes": 130569
    },
    {
      "id": "room-17",
      "src": "/images/rooms/room-17.jpg",
      "category": "rooms",
      "label": "Guest Room 17",
      "filename": "room-17.jpg",
      "sizeBytes": 229674
    },
    {
      "id": "room-18",
      "src": "/images/rooms/room-18.jpg",
      "category": "rooms",
      "label": "Guest Room 18",
      "filename": "room-18.jpg",
      "sizeBytes": 282919
    },
    {
      "id": "room-19",
      "src": "/images/rooms/room-19.jpg",
      "category": "rooms",
      "label": "Guest Room 19",
      "filename": "room-19.jpg",
      "sizeBytes": 312945
    },
    {
      "id": "room-20",
      "src": "/images/rooms/room-20.jpg",
      "category": "rooms",
      "label": "Guest Room 20",
      "filename": "room-20.jpg",
      "sizeBytes": 594729
    },
    {
      "id": "room-21",
      "src": "/images/rooms/room-21.jpg",
      "category": "rooms",
      "label": "Guest Room 21",
      "filename": "room-21.jpg",
      "sizeBytes": 415324
    },
    {
      "id": "room-22",
      "src": "/images/rooms/room-22.jpg",
      "category": "rooms",
      "label": "Guest Room 22",
      "filename": "room-22.jpg",
      "sizeBytes": 207397
    },
    {
      "id": "room-23",
      "src": "/images/rooms/room-23.jpg",
      "category": "rooms",
      "label": "Guest Room 23",
      "filename": "room-23.jpg",
      "sizeBytes": 270648
    },
    {
      "id": "room-24",
      "src": "/images/rooms/room-24.jpg",
      "category": "rooms",
      "label": "Guest Room 24",
      "filename": "room-24.jpg",
      "sizeBytes": 145484
    },
    {
      "id": "room-25",
      "src": "/images/rooms/room-25.jpg",
      "category": "rooms",
      "label": "Guest Room 25",
      "filename": "room-25.jpg",
      "sizeBytes": 440684
    },
    {
      "id": "room-26",
      "src": "/images/rooms/room-26.jpg",
      "category": "rooms",
      "label": "Guest Room 26",
      "filename": "room-26.jpg",
      "sizeBytes": 245290
    },
    {
      "id": "room-27",
      "src": "/images/rooms/room-27.jpg",
      "category": "rooms",
      "label": "Guest Room 27",
      "filename": "room-27.jpg",
      "sizeBytes": 153469
    },
    {
      "id": "room-28",
      "src": "/images/rooms/room-28.jpg",
      "category": "rooms",
      "label": "Guest Room 28",
      "filename": "room-28.jpg",
      "sizeBytes": 380007
    },
    {
      "id": "room-29",
      "src": "/images/rooms/room-29.jpg",
      "category": "rooms",
      "label": "Guest Room 29",
      "filename": "room-29.jpg",
      "sizeBytes": 329279
    },
    {
      "id": "room-30",
      "src": "/images/rooms/room-30.jpg",
      "category": "rooms",
      "label": "Guest Room 30",
      "filename": "room-30.jpg",
      "sizeBytes": 171654
    },
    {
      "id": "room-31",
      "src": "/images/rooms/room-31.jpg",
      "category": "rooms",
      "label": "Guest Room 31",
      "filename": "room-31.jpg",
      "sizeBytes": 414022
    },
    {
      "id": "room-32",
      "src": "/images/rooms/room-32.jpg",
      "category": "rooms",
      "label": "Guest Room 32",
      "filename": "room-32.jpg",
      "sizeBytes": 590561
    },
    {
      "id": "room-33",
      "src": "/images/rooms/room-33.jpg",
      "category": "rooms",
      "label": "Guest Room 33",
      "filename": "room-33.jpg",
      "sizeBytes": 118176
    },
    {
      "id": "room-34",
      "src": "/images/rooms/room-34.jpg",
      "category": "rooms",
      "label": "Guest Room 34",
      "filename": "room-34.jpg",
      "sizeBytes": 373629
    },
    {
      "id": "room-35",
      "src": "/images/rooms/room-35.jpg",
      "category": "rooms",
      "label": "Guest Room 35",
      "filename": "room-35.jpg",
      "sizeBytes": 153780
    },
    {
      "id": "room-36",
      "src": "/images/rooms/room-36.jpg",
      "category": "rooms",
      "label": "Guest Room 36",
      "filename": "room-36.jpg",
      "sizeBytes": 231748
    },
    {
      "id": "room-37",
      "src": "/images/rooms/room-37.jpg",
      "category": "rooms",
      "label": "Guest Room 37",
      "filename": "room-37.jpg",
      "sizeBytes": 208182
    },
    {
      "id": "room-38",
      "src": "/images/rooms/room-38.jpg",
      "category": "rooms",
      "label": "Guest Room 38",
      "filename": "room-38.jpg",
      "sizeBytes": 148080
    },
    {
      "id": "room-39",
      "src": "/images/rooms/room-39.jpg",
      "category": "rooms",
      "label": "Guest Room 39",
      "filename": "room-39.jpg",
      "sizeBytes": 119555
    },
    {
      "id": "room-40",
      "src": "/images/rooms/room-40.jpg",
      "category": "rooms",
      "label": "Guest Room 40",
      "filename": "room-40.jpg",
      "sizeBytes": 154634
    },
    {
      "id": "room-41",
      "src": "/images/rooms/room-41.jpg",
      "category": "rooms",
      "label": "Guest Room 41",
      "filename": "room-41.jpg",
      "sizeBytes": 377647
    },
    {
      "id": "room-42",
      "src": "/images/rooms/room-42.jpg",
      "category": "rooms",
      "label": "Guest Room 42",
      "filename": "room-42.jpg",
      "sizeBytes": 302075
    },
    {
      "id": "room-43",
      "src": "/images/rooms/room-43.jpg",
      "category": "rooms",
      "label": "Guest Room 43",
      "filename": "room-43.jpg",
      "sizeBytes": 269728
    },
    {
      "id": "room-44",
      "src": "/images/rooms/room-44.jpg",
      "category": "rooms",
      "label": "Guest Room 44",
      "filename": "room-44.jpg",
      "sizeBytes": 110721
    },
    {
      "id": "room-45",
      "src": "/images/rooms/room-45.jpg",
      "category": "rooms",
      "label": "Guest Room 45",
      "filename": "room-45.jpg",
      "sizeBytes": 231144
    },
    {
      "id": "room-46",
      "src": "/images/rooms/room-46.jpg",
      "category": "rooms",
      "label": "Guest Room 46",
      "filename": "room-46.jpg",
      "sizeBytes": 182504
    },
    {
      "id": "room-47",
      "src": "/images/rooms/room-47.jpg",
      "category": "rooms",
      "label": "Guest Room 47",
      "filename": "room-47.jpg",
      "sizeBytes": 140737
    },
    {
      "id": "room-48",
      "src": "/images/rooms/room-48.jpg",
      "category": "rooms",
      "label": "Guest Room 48",
      "filename": "room-48.jpg",
      "sizeBytes": 352030
    },
    {
      "id": "room-49",
      "src": "/images/rooms/room-49.jpg",
      "category": "rooms",
      "label": "Guest Room 49",
      "filename": "room-49.jpg",
      "sizeBytes": 211652
    },
    {
      "id": "room-50",
      "src": "/images/rooms/room-50.jpg",
      "category": "rooms",
      "label": "Guest Room 50",
      "filename": "room-50.jpg",
      "sizeBytes": 168809
    },
    {
      "id": "room-51",
      "src": "/images/rooms/room-51.jpg",
      "category": "rooms",
      "label": "Guest Room 51",
      "filename": "room-51.jpg",
      "sizeBytes": 166745
    },
    {
      "id": "room-52",
      "src": "/images/rooms/room-52.jpg",
      "category": "rooms",
      "label": "Guest Room 52",
      "filename": "room-52.jpg",
      "sizeBytes": 267134
    },
    {
      "id": "room-53",
      "src": "/images/rooms/room-53.jpg",
      "category": "rooms",
      "label": "Guest Room 53",
      "filename": "room-53.jpg",
      "sizeBytes": 201924
    },
    {
      "id": "room-54",
      "src": "/images/rooms/room-54.jpg",
      "category": "rooms",
      "label": "Guest Room 54",
      "filename": "room-54.jpg",
      "sizeBytes": 194029
    },
    {
      "id": "room-55",
      "src": "/images/rooms/room-55.jpg",
      "category": "rooms",
      "label": "Guest Room 55",
      "filename": "room-55.jpg",
      "sizeBytes": 213335
    },
    {
      "id": "room-56",
      "src": "/images/rooms/room-56.jpg",
      "category": "rooms",
      "label": "Guest Room 56",
      "filename": "room-56.jpg",
      "sizeBytes": 126848
    },
    {
      "id": "room-57",
      "src": "/images/rooms/room-57.jpg",
      "category": "rooms",
      "label": "Guest Room 57",
      "filename": "room-57.jpg",
      "sizeBytes": 192813
    },
    {
      "id": "room-58",
      "src": "/images/rooms/room-58.jpg",
      "category": "rooms",
      "label": "Guest Room 58",
      "filename": "room-58.jpg",
      "sizeBytes": 109927
    },
    {
      "id": "room-59",
      "src": "/images/rooms/room-59.jpg",
      "category": "rooms",
      "label": "Guest Room 59",
      "filename": "room-59.jpg",
      "sizeBytes": 551666
    },
    {
      "id": "room-60",
      "src": "/images/rooms/room-60.jpg",
      "category": "rooms",
      "label": "Guest Room 60",
      "filename": "room-60.jpg",
      "sizeBytes": 246358
    }
  ],
  "exterior": [
    {
      "id": "exterior-01",
      "src": "/images/exterior/exterior-01.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 01",
      "filename": "exterior-01.jpg",
      "sizeBytes": 90642
    },
    {
      "id": "exterior-02",
      "src": "/images/exterior/exterior-02.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 02",
      "filename": "exterior-02.jpg",
      "sizeBytes": 580521
    },
    {
      "id": "exterior-03",
      "src": "/images/exterior/exterior-03.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 03",
      "filename": "exterior-03.jpg",
      "sizeBytes": 31399
    },
    {
      "id": "exterior-04",
      "src": "/images/exterior/exterior-04.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 04",
      "filename": "exterior-04.jpg",
      "sizeBytes": 378076
    },
    {
      "id": "exterior-05",
      "src": "/images/exterior/exterior-05.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 05",
      "filename": "exterior-05.jpg",
      "sizeBytes": 387629
    },
    {
      "id": "exterior-06",
      "src": "/images/exterior/exterior-06.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 06",
      "filename": "exterior-06.jpg",
      "sizeBytes": 374435
    },
    {
      "id": "exterior-07",
      "src": "/images/exterior/exterior-07.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 07",
      "filename": "exterior-07.jpg",
      "sizeBytes": 232518
    },
    {
      "id": "exterior-08",
      "src": "/images/exterior/exterior-08.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 08",
      "filename": "exterior-08.jpg",
      "sizeBytes": 275476
    },
    {
      "id": "exterior-09",
      "src": "/images/exterior/exterior-09.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 09",
      "filename": "exterior-09.jpg",
      "sizeBytes": 414249
    },
    {
      "id": "exterior-10",
      "src": "/images/exterior/exterior-10.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 10",
      "filename": "exterior-10.jpg",
      "sizeBytes": 417480
    },
    {
      "id": "exterior-11",
      "src": "/images/exterior/exterior-11.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 11",
      "filename": "exterior-11.jpg",
      "sizeBytes": 364647
    },
    {
      "id": "exterior-12",
      "src": "/images/exterior/exterior-12.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 12",
      "filename": "exterior-12.jpg",
      "sizeBytes": 54452
    },
    {
      "id": "exterior-13",
      "src": "/images/exterior/exterior-13.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 13",
      "filename": "exterior-13.jpg",
      "sizeBytes": 59229
    },
    {
      "id": "exterior-14",
      "src": "/images/exterior/exterior-14.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 14",
      "filename": "exterior-14.jpg",
      "sizeBytes": 38725
    },
    {
      "id": "exterior-15",
      "src": "/images/exterior/exterior-15.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 15",
      "filename": "exterior-15.jpg",
      "sizeBytes": 41498
    },
    {
      "id": "exterior-16",
      "src": "/images/exterior/exterior-16.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 16",
      "filename": "exterior-16.jpg",
      "sizeBytes": 406558
    },
    {
      "id": "exterior-17",
      "src": "/images/exterior/exterior-17.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 17",
      "filename": "exterior-17.jpg",
      "sizeBytes": 289327
    },
    {
      "id": "exterior-18",
      "src": "/images/exterior/exterior-18.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 18",
      "filename": "exterior-18.jpg",
      "sizeBytes": 302572
    },
    {
      "id": "exterior-19",
      "src": "/images/exterior/exterior-19.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 19",
      "filename": "exterior-19.jpg",
      "sizeBytes": 265735
    },
    {
      "id": "exterior-20",
      "src": "/images/exterior/exterior-20.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 20",
      "filename": "exterior-20.jpg",
      "sizeBytes": 439396
    },
    {
      "id": "exterior-21",
      "src": "/images/exterior/exterior-21.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 21",
      "filename": "exterior-21.jpg",
      "sizeBytes": 483030
    },
    {
      "id": "exterior-22",
      "src": "/images/exterior/exterior-22.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 22",
      "filename": "exterior-22.jpg",
      "sizeBytes": 220300
    },
    {
      "id": "exterior-23",
      "src": "/images/exterior/exterior-23.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 23",
      "filename": "exterior-23.jpg",
      "sizeBytes": 361006
    },
    {
      "id": "exterior-24",
      "src": "/images/exterior/exterior-24.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 24",
      "filename": "exterior-24.jpg",
      "sizeBytes": 282436
    },
    {
      "id": "exterior-25",
      "src": "/images/exterior/exterior-25.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 25",
      "filename": "exterior-25.jpg",
      "sizeBytes": 287143
    },
    {
      "id": "exterior-26",
      "src": "/images/exterior/exterior-26.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 26",
      "filename": "exterior-26.jpg",
      "sizeBytes": 461299
    },
    {
      "id": "exterior-27",
      "src": "/images/exterior/exterior-27.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 27",
      "filename": "exterior-27.jpg",
      "sizeBytes": 146483
    },
    {
      "id": "exterior-28",
      "src": "/images/exterior/exterior-28.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 28",
      "filename": "exterior-28.jpg",
      "sizeBytes": 254199
    },
    {
      "id": "exterior-29",
      "src": "/images/exterior/exterior-29.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 29",
      "filename": "exterior-29.jpg",
      "sizeBytes": 452882
    },
    {
      "id": "exterior-30",
      "src": "/images/exterior/exterior-30.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 30",
      "filename": "exterior-30.jpg",
      "sizeBytes": 436254
    },
    {
      "id": "exterior-31",
      "src": "/images/exterior/exterior-31.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 31",
      "filename": "exterior-31.jpg",
      "sizeBytes": 198220
    },
    {
      "id": "exterior-32",
      "src": "/images/exterior/exterior-32.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 32",
      "filename": "exterior-32.jpg",
      "sizeBytes": 424321
    },
    {
      "id": "exterior-33",
      "src": "/images/exterior/exterior-33.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 33",
      "filename": "exterior-33.jpg",
      "sizeBytes": 238736
    },
    {
      "id": "exterior-34",
      "src": "/images/exterior/exterior-34.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 34",
      "filename": "exterior-34.jpg",
      "sizeBytes": 678208
    },
    {
      "id": "exterior-35",
      "src": "/images/exterior/exterior-35.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 35",
      "filename": "exterior-35.jpg",
      "sizeBytes": 463076
    },
    {
      "id": "exterior-36",
      "src": "/images/exterior/exterior-36.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 36",
      "filename": "exterior-36.jpg",
      "sizeBytes": 214817
    },
    {
      "id": "exterior-37",
      "src": "/images/exterior/exterior-37.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 37",
      "filename": "exterior-37.jpg",
      "sizeBytes": 319039
    },
    {
      "id": "exterior-38",
      "src": "/images/exterior/exterior-38.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 38",
      "filename": "exterior-38.jpg",
      "sizeBytes": 138354
    },
    {
      "id": "exterior-39",
      "src": "/images/exterior/exterior-39.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 39",
      "filename": "exterior-39.jpg",
      "sizeBytes": 531303
    },
    {
      "id": "exterior-40",
      "src": "/images/exterior/exterior-40.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 40",
      "filename": "exterior-40.jpg",
      "sizeBytes": 170402
    },
    {
      "id": "exterior-41",
      "src": "/images/exterior/exterior-41.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 41",
      "filename": "exterior-41.jpg",
      "sizeBytes": 347019
    },
    {
      "id": "exterior-42",
      "src": "/images/exterior/exterior-42.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 42",
      "filename": "exterior-42.jpg",
      "sizeBytes": 304201
    },
    {
      "id": "exterior-43",
      "src": "/images/exterior/exterior-43.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 43",
      "filename": "exterior-43.jpg",
      "sizeBytes": 392086
    },
    {
      "id": "exterior-44",
      "src": "/images/exterior/exterior-44.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 44",
      "filename": "exterior-44.jpg",
      "sizeBytes": 481739
    },
    {
      "id": "exterior-45",
      "src": "/images/exterior/exterior-45.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 45",
      "filename": "exterior-45.jpg",
      "sizeBytes": 302607
    },
    {
      "id": "exterior-46",
      "src": "/images/exterior/exterior-46.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 46",
      "filename": "exterior-46.jpg",
      "sizeBytes": 406040
    },
    {
      "id": "exterior-47",
      "src": "/images/exterior/exterior-47.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 47",
      "filename": "exterior-47.jpg",
      "sizeBytes": 243041
    },
    {
      "id": "exterior-48",
      "src": "/images/exterior/exterior-48.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 48",
      "filename": "exterior-48.jpg",
      "sizeBytes": 212547
    },
    {
      "id": "exterior-49",
      "src": "/images/exterior/exterior-49.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 49",
      "filename": "exterior-49.jpg",
      "sizeBytes": 452748
    },
    {
      "id": "exterior-50",
      "src": "/images/exterior/exterior-50.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 50",
      "filename": "exterior-50.jpg",
      "sizeBytes": 353246
    },
    {
      "id": "exterior-51",
      "src": "/images/exterior/exterior-51.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 51",
      "filename": "exterior-51.jpg",
      "sizeBytes": 234141
    },
    {
      "id": "exterior-52",
      "src": "/images/exterior/exterior-52.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 52",
      "filename": "exterior-52.jpg",
      "sizeBytes": 312031
    },
    {
      "id": "exterior-53",
      "src": "/images/exterior/exterior-53.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 53",
      "filename": "exterior-53.jpg",
      "sizeBytes": 476755
    },
    {
      "id": "exterior-54",
      "src": "/images/exterior/exterior-54.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 54",
      "filename": "exterior-54.jpg",
      "sizeBytes": 465641
    },
    {
      "id": "exterior-55",
      "src": "/images/exterior/exterior-55.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 55",
      "filename": "exterior-55.jpg",
      "sizeBytes": 422360
    },
    {
      "id": "exterior-56",
      "src": "/images/exterior/exterior-56.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 56",
      "filename": "exterior-56.jpg",
      "sizeBytes": 299765
    },
    {
      "id": "exterior-57",
      "src": "/images/exterior/exterior-57.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 57",
      "filename": "exterior-57.jpg",
      "sizeBytes": 335509
    },
    {
      "id": "exterior-58",
      "src": "/images/exterior/exterior-58.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 58",
      "filename": "exterior-58.jpg",
      "sizeBytes": 270205
    },
    {
      "id": "exterior-59",
      "src": "/images/exterior/exterior-59.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 59",
      "filename": "exterior-59.jpg",
      "sizeBytes": 335080
    },
    {
      "id": "exterior-60",
      "src": "/images/exterior/exterior-60.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 60",
      "filename": "exterior-60.jpg",
      "sizeBytes": 245439
    },
    {
      "id": "exterior-61",
      "src": "/images/exterior/exterior-61.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 61",
      "filename": "exterior-61.jpg",
      "sizeBytes": 199525
    },
    {
      "id": "exterior-62",
      "src": "/images/exterior/exterior-62.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 62",
      "filename": "exterior-62.jpg",
      "sizeBytes": 446452
    },
    {
      "id": "exterior-63",
      "src": "/images/exterior/exterior-63.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 63",
      "filename": "exterior-63.jpg",
      "sizeBytes": 406040
    },
    {
      "id": "exterior-64",
      "src": "/images/exterior/exterior-64.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 64",
      "filename": "exterior-64.jpg",
      "sizeBytes": 219928
    },
    {
      "id": "exterior-65",
      "src": "/images/exterior/exterior-65.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 65",
      "filename": "exterior-65.jpg",
      "sizeBytes": 248533
    },
    {
      "id": "exterior-66",
      "src": "/images/exterior/exterior-66.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 66",
      "filename": "exterior-66.jpg",
      "sizeBytes": 436219
    },
    {
      "id": "exterior-67",
      "src": "/images/exterior/exterior-67.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 67",
      "filename": "exterior-67.jpg",
      "sizeBytes": 290014
    },
    {
      "id": "exterior-68",
      "src": "/images/exterior/exterior-68.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 68",
      "filename": "exterior-68.jpg",
      "sizeBytes": 387315
    },
    {
      "id": "exterior-69",
      "src": "/images/exterior/exterior-69.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 69",
      "filename": "exterior-69.jpg",
      "sizeBytes": 331649
    },
    {
      "id": "exterior-70",
      "src": "/images/exterior/exterior-70.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 70",
      "filename": "exterior-70.jpg",
      "sizeBytes": 267689
    },
    {
      "id": "exterior-71",
      "src": "/images/exterior/exterior-71.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 71",
      "filename": "exterior-71.jpg",
      "sizeBytes": 227616
    },
    {
      "id": "exterior-72",
      "src": "/images/exterior/exterior-72.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 72",
      "filename": "exterior-72.jpg",
      "sizeBytes": 233038
    },
    {
      "id": "exterior-73",
      "src": "/images/exterior/exterior-73.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 73",
      "filename": "exterior-73.jpg",
      "sizeBytes": 368812
    },
    {
      "id": "exterior-74",
      "src": "/images/exterior/exterior-74.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 74",
      "filename": "exterior-74.jpg",
      "sizeBytes": 279347
    },
    {
      "id": "exterior-75",
      "src": "/images/exterior/exterior-75.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 75",
      "filename": "exterior-75.jpg",
      "sizeBytes": 253772
    },
    {
      "id": "exterior-76",
      "src": "/images/exterior/exterior-76.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 76",
      "filename": "exterior-76.jpg",
      "sizeBytes": 378392
    },
    {
      "id": "exterior-77",
      "src": "/images/exterior/exterior-77.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 77",
      "filename": "exterior-77.jpg",
      "sizeBytes": 200490
    },
    {
      "id": "exterior-78",
      "src": "/images/exterior/exterior-78.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 78",
      "filename": "exterior-78.jpg",
      "sizeBytes": 121703
    },
    {
      "id": "exterior-79",
      "src": "/images/exterior/exterior-79.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 79",
      "filename": "exterior-79.jpg",
      "sizeBytes": 432233
    },
    {
      "id": "exterior-80",
      "src": "/images/exterior/exterior-80.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 80",
      "filename": "exterior-80.jpg",
      "sizeBytes": 334763
    },
    {
      "id": "exterior-81",
      "src": "/images/exterior/exterior-81.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 81",
      "filename": "exterior-81.jpg",
      "sizeBytes": 465577
    },
    {
      "id": "exterior-82",
      "src": "/images/exterior/exterior-82.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 82",
      "filename": "exterior-82.jpg",
      "sizeBytes": 350175
    },
    {
      "id": "exterior-83",
      "src": "/images/exterior/exterior-83.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 83",
      "filename": "exterior-83.jpg",
      "sizeBytes": 213474
    },
    {
      "id": "exterior-84",
      "src": "/images/exterior/exterior-84.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 84",
      "filename": "exterior-84.jpg",
      "sizeBytes": 120526
    },
    {
      "id": "exterior-85",
      "src": "/images/exterior/exterior-85.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 85",
      "filename": "exterior-85.jpg",
      "sizeBytes": 513185
    },
    {
      "id": "exterior-86",
      "src": "/images/exterior/exterior-86.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 86",
      "filename": "exterior-86.jpg",
      "sizeBytes": 55497
    },
    {
      "id": "exterior-87",
      "src": "/images/exterior/exterior-87.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 87",
      "filename": "exterior-87.jpg",
      "sizeBytes": 293801
    },
    {
      "id": "exterior-88",
      "src": "/images/exterior/exterior-88.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 88",
      "filename": "exterior-88.jpg",
      "sizeBytes": 327418
    },
    {
      "id": "exterior-89",
      "src": "/images/exterior/exterior-89.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 89",
      "filename": "exterior-89.jpg",
      "sizeBytes": 235587
    },
    {
      "id": "exterior-90",
      "src": "/images/exterior/exterior-90.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 90",
      "filename": "exterior-90.jpg",
      "sizeBytes": 483949
    },
    {
      "id": "exterior-91",
      "src": "/images/exterior/exterior-91.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 91",
      "filename": "exterior-91.jpg",
      "sizeBytes": 341402
    },
    {
      "id": "exterior-92",
      "src": "/images/exterior/exterior-92.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 92",
      "filename": "exterior-92.jpg",
      "sizeBytes": 264261
    },
    {
      "id": "exterior-93",
      "src": "/images/exterior/exterior-93.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 93",
      "filename": "exterior-93.jpg",
      "sizeBytes": 140520
    },
    {
      "id": "exterior-94",
      "src": "/images/exterior/exterior-94.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 94",
      "filename": "exterior-94.jpg",
      "sizeBytes": 892732
    },
    {
      "id": "exterior-95",
      "src": "/images/exterior/exterior-95.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 95",
      "filename": "exterior-95.jpg",
      "sizeBytes": 236145
    },
    {
      "id": "exterior-96",
      "src": "/images/exterior/exterior-96.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 96",
      "filename": "exterior-96.jpg",
      "sizeBytes": 271935
    },
    {
      "id": "exterior-97",
      "src": "/images/exterior/exterior-97.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 97",
      "filename": "exterior-97.jpg",
      "sizeBytes": 317883
    },
    {
      "id": "exterior-98",
      "src": "/images/exterior/exterior-98.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 98",
      "filename": "exterior-98.jpg",
      "sizeBytes": 297848
    },
    {
      "id": "exterior-99",
      "src": "/images/exterior/exterior-99.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 99",
      "filename": "exterior-99.jpg",
      "sizeBytes": 403980
    },
    {
      "id": "exterior-100",
      "src": "/images/exterior/exterior-100.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 100",
      "filename": "exterior-100.jpg",
      "sizeBytes": 362630
    },
    {
      "id": "exterior-101",
      "src": "/images/exterior/exterior-101.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 101",
      "filename": "exterior-101.jpg",
      "sizeBytes": 263547
    },
    {
      "id": "exterior-102",
      "src": "/images/exterior/exterior-102.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 102",
      "filename": "exterior-102.jpg",
      "sizeBytes": 206132
    },
    {
      "id": "exterior-103",
      "src": "/images/exterior/exterior-103.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 103",
      "filename": "exterior-103.jpg",
      "sizeBytes": 294849
    },
    {
      "id": "exterior-104",
      "src": "/images/exterior/exterior-104.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 104",
      "filename": "exterior-104.jpg",
      "sizeBytes": 249770
    },
    {
      "id": "exterior-105",
      "src": "/images/exterior/exterior-105.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 105",
      "filename": "exterior-105.jpg",
      "sizeBytes": 413027
    },
    {
      "id": "exterior-106",
      "src": "/images/exterior/exterior-106.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 106",
      "filename": "exterior-106.jpg",
      "sizeBytes": 612493
    },
    {
      "id": "exterior-107",
      "src": "/images/exterior/exterior-107.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 107",
      "filename": "exterior-107.jpg",
      "sizeBytes": 412354
    },
    {
      "id": "exterior-108",
      "src": "/images/exterior/exterior-108.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 108",
      "filename": "exterior-108.jpg",
      "sizeBytes": 431783
    },
    {
      "id": "exterior-109",
      "src": "/images/exterior/exterior-109.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 109",
      "filename": "exterior-109.jpg",
      "sizeBytes": 202953
    },
    {
      "id": "exterior-110",
      "src": "/images/exterior/exterior-110.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 110",
      "filename": "exterior-110.jpg",
      "sizeBytes": 383977
    },
    {
      "id": "exterior-111",
      "src": "/images/exterior/exterior-111.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 111",
      "filename": "exterior-111.jpg",
      "sizeBytes": 400759
    },
    {
      "id": "exterior-112",
      "src": "/images/exterior/exterior-112.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 112",
      "filename": "exterior-112.jpg",
      "sizeBytes": 195252
    },
    {
      "id": "exterior-113",
      "src": "/images/exterior/exterior-113.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 113",
      "filename": "exterior-113.jpg",
      "sizeBytes": 358513
    },
    {
      "id": "exterior-114",
      "src": "/images/exterior/exterior-114.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 114",
      "filename": "exterior-114.jpg",
      "sizeBytes": 300770
    },
    {
      "id": "exterior-115",
      "src": "/images/exterior/exterior-115.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 115",
      "filename": "exterior-115.jpg",
      "sizeBytes": 293206
    },
    {
      "id": "exterior-116",
      "src": "/images/exterior/exterior-116.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 116",
      "filename": "exterior-116.jpg",
      "sizeBytes": 949562
    },
    {
      "id": "exterior-117",
      "src": "/images/exterior/exterior-117.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 117",
      "filename": "exterior-117.jpg",
      "sizeBytes": 728598
    },
    {
      "id": "exterior-118",
      "src": "/images/exterior/exterior-118.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 118",
      "filename": "exterior-118.jpg",
      "sizeBytes": 518070
    },
    {
      "id": "exterior-119",
      "src": "/images/exterior/exterior-119.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 119",
      "filename": "exterior-119.jpg",
      "sizeBytes": 361169
    },
    {
      "id": "exterior-120",
      "src": "/images/exterior/exterior-120.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 120",
      "filename": "exterior-120.jpg",
      "sizeBytes": 156612
    },
    {
      "id": "exterior-121",
      "src": "/images/exterior/exterior-121.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 121",
      "filename": "exterior-121.jpg",
      "sizeBytes": 249603
    },
    {
      "id": "exterior-122",
      "src": "/images/exterior/exterior-122.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 122",
      "filename": "exterior-122.jpg",
      "sizeBytes": 398283
    },
    {
      "id": "exterior-123",
      "src": "/images/exterior/exterior-123.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 123",
      "filename": "exterior-123.jpg",
      "sizeBytes": 365591
    },
    {
      "id": "exterior-124",
      "src": "/images/exterior/exterior-124.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 124",
      "filename": "exterior-124.jpg",
      "sizeBytes": 271325
    },
    {
      "id": "exterior-125",
      "src": "/images/exterior/exterior-125.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 125",
      "filename": "exterior-125.jpg",
      "sizeBytes": 321227
    },
    {
      "id": "exterior-126",
      "src": "/images/exterior/exterior-126.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 126",
      "filename": "exterior-126.jpg",
      "sizeBytes": 279420
    },
    {
      "id": "exterior-127",
      "src": "/images/exterior/exterior-127.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 127",
      "filename": "exterior-127.jpg",
      "sizeBytes": 159427
    },
    {
      "id": "exterior-128",
      "src": "/images/exterior/exterior-128.jpg",
      "category": "exterior",
      "label": "Hotel Exterior 128",
      "filename": "exterior-128.jpg",
      "sizeBytes": 227621
    }
  ],
  "food-and-drink": [
    {
      "id": "food-01",
      "src": "/images/food-and-drink/food-01.jpg",
      "category": "food-and-drink",
      "label": "Dining & Food 01",
      "filename": "food-01.jpg",
      "sizeBytes": 564684
    },
    {
      "id": "food-02",
      "src": "/images/food-and-drink/food-02.jpg",
      "category": "food-and-drink",
      "label": "Dining & Food 02",
      "filename": "food-02.jpg",
      "sizeBytes": 333252
    },
    {
      "id": "food-03",
      "src": "/images/food-and-drink/food-03.jpg",
      "category": "food-and-drink",
      "label": "Dining & Food 03",
      "filename": "food-03.jpg",
      "sizeBytes": 284371
    },
    {
      "id": "food-04",
      "src": "/images/food-and-drink/food-04.jpg",
      "category": "food-and-drink",
      "label": "Dining & Food 04",
      "filename": "food-04.jpg",
      "sizeBytes": 204399
    }
  ],
  "by-owner": [
    {
      "id": "owner-01",
      "src": "/images/by-owner/owner-01.jpg",
      "category": "by-owner",
      "label": "Owner Featured View 01",
      "filename": "owner-01.jpg",
      "sizeBytes": 90642
    }
  ],
  "from-visitors": [
    {
      "id": "visitor-01",
      "src": "/images/from-visitors/visitor-01.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 01",
      "filename": "visitor-01.jpg",
      "sizeBytes": 176508
    },
    {
      "id": "visitor-02",
      "src": "/images/from-visitors/visitor-02.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 02",
      "filename": "visitor-02.jpg",
      "sizeBytes": 152429
    },
    {
      "id": "visitor-03",
      "src": "/images/from-visitors/visitor-03.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 03",
      "filename": "visitor-03.jpg",
      "sizeBytes": 122325
    },
    {
      "id": "visitor-04",
      "src": "/images/from-visitors/visitor-04.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 04",
      "filename": "visitor-04.jpg",
      "sizeBytes": 90530
    },
    {
      "id": "visitor-05",
      "src": "/images/from-visitors/visitor-05.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 05",
      "filename": "visitor-05.jpg",
      "sizeBytes": 404399
    },
    {
      "id": "visitor-06",
      "src": "/images/from-visitors/visitor-06.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 06",
      "filename": "visitor-06.jpg",
      "sizeBytes": 441546
    },
    {
      "id": "visitor-07",
      "src": "/images/from-visitors/visitor-07.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 07",
      "filename": "visitor-07.jpg",
      "sizeBytes": 180894
    },
    {
      "id": "visitor-08",
      "src": "/images/from-visitors/visitor-08.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 08",
      "filename": "visitor-08.jpg",
      "sizeBytes": 502476
    },
    {
      "id": "visitor-09",
      "src": "/images/from-visitors/visitor-09.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 09",
      "filename": "visitor-09.jpg",
      "sizeBytes": 613786
    },
    {
      "id": "visitor-10",
      "src": "/images/from-visitors/visitor-10.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 10",
      "filename": "visitor-10.jpg",
      "sizeBytes": 329121
    },
    {
      "id": "visitor-11",
      "src": "/images/from-visitors/visitor-11.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 11",
      "filename": "visitor-11.jpg",
      "sizeBytes": 425547
    },
    {
      "id": "visitor-12",
      "src": "/images/from-visitors/visitor-12.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 12",
      "filename": "visitor-12.jpg",
      "sizeBytes": 286349
    },
    {
      "id": "visitor-13",
      "src": "/images/from-visitors/visitor-13.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 13",
      "filename": "visitor-13.jpg",
      "sizeBytes": 527271
    },
    {
      "id": "visitor-14",
      "src": "/images/from-visitors/visitor-14.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 14",
      "filename": "visitor-14.jpg",
      "sizeBytes": 198463
    },
    {
      "id": "visitor-15",
      "src": "/images/from-visitors/visitor-15.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 15",
      "filename": "visitor-15.jpg",
      "sizeBytes": 196335
    },
    {
      "id": "visitor-16",
      "src": "/images/from-visitors/visitor-16.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 16",
      "filename": "visitor-16.jpg",
      "sizeBytes": 366918
    },
    {
      "id": "visitor-17",
      "src": "/images/from-visitors/visitor-17.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 17",
      "filename": "visitor-17.jpg",
      "sizeBytes": 208520
    },
    {
      "id": "visitor-18",
      "src": "/images/from-visitors/visitor-18.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 18",
      "filename": "visitor-18.jpg",
      "sizeBytes": 239668
    },
    {
      "id": "visitor-19",
      "src": "/images/from-visitors/visitor-19.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 19",
      "filename": "visitor-19.jpg",
      "sizeBytes": 164593
    },
    {
      "id": "visitor-20",
      "src": "/images/from-visitors/visitor-20.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 20",
      "filename": "visitor-20.jpg",
      "sizeBytes": 214911
    },
    {
      "id": "visitor-21",
      "src": "/images/from-visitors/visitor-21.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 21",
      "filename": "visitor-21.jpg",
      "sizeBytes": 351647
    },
    {
      "id": "visitor-22",
      "src": "/images/from-visitors/visitor-22.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 22",
      "filename": "visitor-22.jpg",
      "sizeBytes": 430079
    },
    {
      "id": "visitor-23",
      "src": "/images/from-visitors/visitor-23.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 23",
      "filename": "visitor-23.jpg",
      "sizeBytes": 247278
    },
    {
      "id": "visitor-24",
      "src": "/images/from-visitors/visitor-24.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 24",
      "filename": "visitor-24.jpg",
      "sizeBytes": 230384
    },
    {
      "id": "visitor-25",
      "src": "/images/from-visitors/visitor-25.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 25",
      "filename": "visitor-25.jpg",
      "sizeBytes": 116976
    },
    {
      "id": "visitor-26",
      "src": "/images/from-visitors/visitor-26.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 26",
      "filename": "visitor-26.jpg",
      "sizeBytes": 357502
    },
    {
      "id": "visitor-27",
      "src": "/images/from-visitors/visitor-27.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 27",
      "filename": "visitor-27.jpg",
      "sizeBytes": 54332
    },
    {
      "id": "visitor-28",
      "src": "/images/from-visitors/visitor-28.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 28",
      "filename": "visitor-28.jpg",
      "sizeBytes": 176256
    },
    {
      "id": "visitor-29",
      "src": "/images/from-visitors/visitor-29.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 29",
      "filename": "visitor-29.jpg",
      "sizeBytes": 216267
    },
    {
      "id": "visitor-30",
      "src": "/images/from-visitors/visitor-30.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 30",
      "filename": "visitor-30.jpg",
      "sizeBytes": 327188
    },
    {
      "id": "visitor-31",
      "src": "/images/from-visitors/visitor-31.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 31",
      "filename": "visitor-31.jpg",
      "sizeBytes": 561531
    },
    {
      "id": "visitor-32",
      "src": "/images/from-visitors/visitor-32.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 32",
      "filename": "visitor-32.jpg",
      "sizeBytes": 439047
    },
    {
      "id": "visitor-33",
      "src": "/images/from-visitors/visitor-33.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 33",
      "filename": "visitor-33.jpg",
      "sizeBytes": 297867
    },
    {
      "id": "visitor-34",
      "src": "/images/from-visitors/visitor-34.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 34",
      "filename": "visitor-34.jpg",
      "sizeBytes": 179434
    },
    {
      "id": "visitor-35",
      "src": "/images/from-visitors/visitor-35.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 35",
      "filename": "visitor-35.jpg",
      "sizeBytes": 129917
    },
    {
      "id": "visitor-36",
      "src": "/images/from-visitors/visitor-36.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 36",
      "filename": "visitor-36.jpg",
      "sizeBytes": 148370
    },
    {
      "id": "visitor-37",
      "src": "/images/from-visitors/visitor-37.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 37",
      "filename": "visitor-37.jpg",
      "sizeBytes": 574087
    },
    {
      "id": "visitor-38",
      "src": "/images/from-visitors/visitor-38.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 38",
      "filename": "visitor-38.jpg",
      "sizeBytes": 265354
    },
    {
      "id": "visitor-39",
      "src": "/images/from-visitors/visitor-39.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 39",
      "filename": "visitor-39.jpg",
      "sizeBytes": 451585
    },
    {
      "id": "visitor-40",
      "src": "/images/from-visitors/visitor-40.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 40",
      "filename": "visitor-40.jpg",
      "sizeBytes": 327030
    },
    {
      "id": "visitor-41",
      "src": "/images/from-visitors/visitor-41.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 41",
      "filename": "visitor-41.jpg",
      "sizeBytes": 298245
    },
    {
      "id": "visitor-42",
      "src": "/images/from-visitors/visitor-42.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 42",
      "filename": "visitor-42.jpg",
      "sizeBytes": 266029
    },
    {
      "id": "visitor-43",
      "src": "/images/from-visitors/visitor-43.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 43",
      "filename": "visitor-43.jpg",
      "sizeBytes": 282744
    },
    {
      "id": "visitor-44",
      "src": "/images/from-visitors/visitor-44.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 44",
      "filename": "visitor-44.jpg",
      "sizeBytes": 315406
    },
    {
      "id": "visitor-45",
      "src": "/images/from-visitors/visitor-45.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 45",
      "filename": "visitor-45.jpg",
      "sizeBytes": 290287
    },
    {
      "id": "visitor-46",
      "src": "/images/from-visitors/visitor-46.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 46",
      "filename": "visitor-46.jpg",
      "sizeBytes": 333395
    },
    {
      "id": "visitor-47",
      "src": "/images/from-visitors/visitor-47.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 47",
      "filename": "visitor-47.jpg",
      "sizeBytes": 471677
    },
    {
      "id": "visitor-48",
      "src": "/images/from-visitors/visitor-48.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 48",
      "filename": "visitor-48.jpg",
      "sizeBytes": 388127
    },
    {
      "id": "visitor-49",
      "src": "/images/from-visitors/visitor-49.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 49",
      "filename": "visitor-49.jpg",
      "sizeBytes": 169825
    },
    {
      "id": "visitor-50",
      "src": "/images/from-visitors/visitor-50.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 50",
      "filename": "visitor-50.jpg",
      "sizeBytes": 140360
    },
    {
      "id": "visitor-51",
      "src": "/images/from-visitors/visitor-51.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 51",
      "filename": "visitor-51.jpg",
      "sizeBytes": 243790
    },
    {
      "id": "visitor-52",
      "src": "/images/from-visitors/visitor-52.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 52",
      "filename": "visitor-52.jpg",
      "sizeBytes": 272790
    },
    {
      "id": "visitor-53",
      "src": "/images/from-visitors/visitor-53.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 53",
      "filename": "visitor-53.jpg",
      "sizeBytes": 231131
    },
    {
      "id": "visitor-54",
      "src": "/images/from-visitors/visitor-54.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 54",
      "filename": "visitor-54.jpg",
      "sizeBytes": 84811
    },
    {
      "id": "visitor-55",
      "src": "/images/from-visitors/visitor-55.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 55",
      "filename": "visitor-55.jpg",
      "sizeBytes": 225644
    },
    {
      "id": "visitor-56",
      "src": "/images/from-visitors/visitor-56.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 56",
      "filename": "visitor-56.jpg",
      "sizeBytes": 255985
    },
    {
      "id": "visitor-57",
      "src": "/images/from-visitors/visitor-57.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 57",
      "filename": "visitor-57.jpg",
      "sizeBytes": 460440
    },
    {
      "id": "visitor-58",
      "src": "/images/from-visitors/visitor-58.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 58",
      "filename": "visitor-58.jpg",
      "sizeBytes": 246403
    },
    {
      "id": "visitor-59",
      "src": "/images/from-visitors/visitor-59.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 59",
      "filename": "visitor-59.jpg",
      "sizeBytes": 288157
    },
    {
      "id": "visitor-60",
      "src": "/images/from-visitors/visitor-60.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 60",
      "filename": "visitor-60.jpg",
      "sizeBytes": 266807
    },
    {
      "id": "visitor-61",
      "src": "/images/from-visitors/visitor-61.jpg",
      "category": "from-visitors",
      "label": "Guest Visitor Photo 61",
      "filename": "visitor-61.jpg",
      "sizeBytes": 477473
    }
  ],
  "general": [
    {
      "id": "general-01",
      "src": "/images/general/general-01.jpg",
      "category": "general",
      "label": "Hotel Gallery Photo 01",
      "filename": "general-01.jpg",
      "sizeBytes": 42086
    },
    {
      "id": "general-02",
      "src": "/images/general/general-02.jpg",
      "category": "general",
      "label": "Hotel Gallery Photo 02",
      "filename": "general-02.jpg",
      "sizeBytes": 115924
    },
    {
      "id": "general-03",
      "src": "/images/general/general-03.jpg",
      "category": "general",
      "label": "Hotel Gallery Photo 03",
      "filename": "general-03.jpg",
      "sizeBytes": 37014
    },
    {
      "id": "general-04",
      "src": "/images/general/general-04.jpg",
      "category": "general",
      "label": "Hotel Gallery Photo 04",
      "filename": "general-04.jpg",
      "sizeBytes": 30098
    },
    {
      "id": "general-05",
      "src": "/images/general/general-05.jpg",
      "category": "general",
      "label": "Hotel Gallery Photo 05",
      "filename": "general-05.jpg",
      "sizeBytes": 48103
    },
    {
      "id": "general-06",
      "src": "/images/general/general-06.jpg",
      "category": "general",
      "label": "Hotel Gallery Photo 06",
      "filename": "general-06.jpg",
      "sizeBytes": 24315
    },
    {
      "id": "general-07",
      "src": "/images/general/general-07.jpg",
      "category": "general",
      "label": "Hotel Gallery Photo 07",
      "filename": "general-07.jpg",
      "sizeBytes": 17903
    },
    {
      "id": "general-08",
      "src": "/images/general/general-08.jpg",
      "category": "general",
      "label": "Hotel Gallery Photo 08",
      "filename": "general-08.jpg",
      "sizeBytes": 40686
    },
    {
      "id": "general-09",
      "src": "/images/general/general-09.jpg",
      "category": "general",
      "label": "Hotel Gallery Photo 09",
      "filename": "general-09.jpg",
      "sizeBytes": 22068
    },
    {
      "id": "general-10",
      "src": "/images/general/general-10.jpg",
      "category": "general",
      "label": "Hotel Gallery Photo 10",
      "filename": "general-10.jpg",
      "sizeBytes": 387674
    },
    {
      "id": "general-11",
      "src": "/images/general/general-11.jpg",
      "category": "general",
      "label": "Hotel Gallery Photo 11",
      "filename": "general-11.jpg",
      "sizeBytes": 32005
    },
    {
      "id": "general-12",
      "src": "/images/general/general-12.jpg",
      "category": "general",
      "label": "Hotel Gallery Photo 12",
      "filename": "general-12.jpg",
      "sizeBytes": 205752
    },
    {
      "id": "general-13",
      "src": "/images/general/general-13.jpg",
      "category": "general",
      "label": "Hotel Gallery Photo 13",
      "filename": "general-13.jpg",
      "sizeBytes": 227737
    },
    {
      "id": "general-14",
      "src": "/images/general/general-14.jpg",
      "category": "general",
      "label": "Hotel Gallery Photo 14",
      "filename": "general-14.jpg",
      "sizeBytes": 74352
    },
    {
      "id": "general-15",
      "src": "/images/general/general-15.jpg",
      "category": "general",
      "label": "Hotel Gallery Photo 15",
      "filename": "general-15.jpg",
      "sizeBytes": 245229
    }
  ]
};
