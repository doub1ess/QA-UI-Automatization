import { test } from "../../fixtures/auth.fixture";
import {MyAdsPage} from "../../pages/myAdsPage/myAdsPage";
import {MainPage} from "../../pages/mainPage/mainPage";
import { CreateNewAdPage } from "../../pages/createNewAdPage/createNewAdPage";

test("Создание объявление со всеми обязательными полями", async ({ authedPage }) => {
    //arrange
    const mainPage = new MainPage(authedPage);
    const myAdsPage = new MyAdsPage(authedPage);
    const createNewAdPage = new CreateNewAdPage(authedPage);
    const timestamp = Date.now();
    const adName = `Title_${timestamp}`;
    const adDescription = `Описание объявления: ${adName}`;

    //act
    await mainPage.openMainPage();
    await mainPage.createAd();
    await createNewAdPage.waitForOpen();

    await createNewAdPage.fillAdName(adName);
    await createNewAdPage.fillAdDescription(adDescription);
    await createNewAdPage.uploadPhoto("./test_data/photo.jpg");
    await createNewAdPage.submitNewAd();

    //assert
    await myAdsPage.assertAdExistInMyAds(adName);
    await myAdsPage.assertRequiredFields();

    //объявление отображается в поиске
    await mainPage.openMainPage();
    await mainPage.searchMyAd(adName);
    await mainPage.assertAdExistInSearch(adName);

});
