# 2023 THE F2E Mission 2 - Presidential Voting Map

## 📙 Introduction

This ia a Presidential Voting Map, allowing users to understand polling information across regions through charts.

![image](./src/assets/img/cover.png)

## 👉 Demo

[2020 總統大選開票地圖](https://president-invoice.vercel.app/)

## 🎨 Designer

[wala](https://2023.thef2e.com/users/12061579704049918951)

## 🔧 Environment

- node version: `^22.22.3 || ^24.15.0 || >=26.0.0`
- pnpm version: `v10.33.4`

## ⚡ Usage

### 🔌 Installation

```
pnpm install
```

### 📦 Commands

```
pnpm start
```

### 🧪 E2E Test

```
pnpm exec playwright install   # first time only
pnpm e2e
```

Tests run against the production build. Set `BASE_URL` to test a deployed site:

```
BASE_URL=https://president-invoice.vercel.app pnpm e2e
```

### 📁 Folder Structure

```

    .
    ├── ...
    ├── app
    │   ├── pages        # page component
    │   │     ├── shell      # child route
    │   │     ├── features   # container component
    │   │     └── ui         # presentational component
    │   │
    │   ├── style        # scss variable、global style
    │   ├── shell        # layout
    │   ├── shared
    |   └── .. ├── ui        # shared component
    └── ...    └── domain
                      ├── configs  # configs
                      ├── models   # data interface
                      ├── services # api services
                      ├── store    # global store
                      └── utils    # utils function


```

### 🔩 Built with

- nrwl nx v23
- angular v22
- angular material
- d3.js
- topojson client
- gsap

### 📊 Data resource

- [中選會](https://db.cec.gov.tw/ElecTable/Election?type=President)
- [內政地理資訊圖資雲整合服務平台](https://www.tgos.tw/tgos/NgdaMap)

### 📘 Process Record

[2023 F2E 鐵人賽心得](https://medium.com/coding-hot-pot/2023-f2e-%E9%90%B5%E4%BA%BA%E8%B3%BD%E5%BF%83%E5%BE%97-9f809fd8e418)
