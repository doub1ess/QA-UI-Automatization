import { test } from "@playwright/test";
import {MainPage} from "../../pages/mainPage/mainPage";

test("Поиск несуществующего объявления", async ({ page }) => {
    //arrange
    const mainPage = new MainPage(page);

    //act
    await mainPage.openMainPage();
    await mainPage.searchAds();

    //assert
    await mainPage.assertNoAdsFound();
    await mainPage.assertFindErrorIsVisible();
});
