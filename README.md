# Paras Sharma — Project Portfolio

This repository holds the source files for my consulting and strategy portfolio website.

**Live portfolio:** https://parassharma09.github.io/paras-sharma-portfolio/

## Published project

### India Market Entry Strategy

**Interactive case study:** https://parassharma09.github.io/paras-sharma-portfolio/projects/india-market-entry/

A consulting case study on whether a US e-cigarette maker should enter India. It covers the market size, entry model, customer economics, a 36-month financial model and a staged funding plan, and ends in a Conditional Go. Visitors can change the market assumptions, stress-test the forecast, play the 36-month plan and test the Month 9 investment decision.

## Folder structure

```text
paras-sharma-portfolio/
├── index.html                  Portfolio homepage
├── README.md                   This file
├── .nojekyll                   Tells GitHub Pages to publish the files as they are
├── assets/                     Homepage styles, fonts and images
└── projects/
    ├── india-market-entry/     Case study page, with its own assets and README
    └── _template/              Blank page and guide for adding a completed project
```

## Technologies used

- HTML, CSS and JavaScript, without any framework or build step
- Microsoft Excel for the financial model behind the case study figures. The workbook is not in this repository
- GitHub Pages for hosting

## Academic project disclaimer

The case study is academic work. It assumes e-cigarettes may be sold in India. Its customer, profit and funding figures are forecasts, proposals or stated assumptions, and the research and pilot it describes have not been carried out. It uses a provisional 18% GST rate, which would need written confirmation. It is not legal, tax or investment advice, and it does not promote any product.

## Run the website locally

Download the repository and open `index.html` in a browser. To run it through a local server instead, use this command in the main folder and open http://localhost:8000:

```text
python -m http.server
```
