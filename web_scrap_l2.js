// Extracting different types of data
import axios from "axios";
import * as cheerio from "cheerio";

async function extractDifferentData() {
  try {
    const response = await axios.get("https://books.toscrape.com/");
    const $ = cheerio.load(response.data);

    // 1. Extract TEXT from elements
    const heading = $("h1").text();
    console.log("heading: ", heading);

    // 2.Extract the attributes (href, src)
    const link = $("a").attr("href");
    console.log("First Link: ", link);

    const allLinks = [];

    $("a").each((index, element) => {
      const href = $(element).attr("href");
      allLinks.push(href);
    });

    // console.log('All links: ', allLinks);

    const imageSrc = $("img").attr("src");
    console.log("Image source: ", imageSrc);

    $(".product_pod").each((index, product) => {
      const name = $(product).find("a").text();
      const price = $(product).find(".price_color").text();

      // console.log(`Product ${index +1 } : `, {
      //     name: name,
      //     price: price
      // })
    });

    const htmlContent = $("*").html();
    // console.log("html: ", htmlContent)

    // Get Multiple attributes at once
    $("meta").each((i, meta) => {
      const name = $(meta).attr("name");
      const content = $(meta).attr("content");
      if (name) {
        console.log(`Meta ${name}:`, content);
      }
    });
  } catch (error) {
    console.error("Error: ", error.message);
  }
}

extractDifferentData();
