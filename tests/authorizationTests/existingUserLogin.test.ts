import { test, expect } from "@playwright/test";
import {LoginPopupPage} from "../../pages/loginPopupPage/loginPopupPage";
import {MainPage} from "../../pages/mainPage/mainPage";
import {MyProfilePage} from "../../pages/myProfilePage/myProfilePage";


test("авторизация существующего пользователя", async ({ page }) => {
    //arrange
    const loginPopup = new LoginPopupPage(page);
    const mainPage = new MainPage(page);
    const myProfilePage = new MyProfilePage(page);

    //Вход в аккаунт
    await mainPage.openMainPage();
    await mainPage.openLoginDesktop();
    await loginPopup.login(
        process.env.E2E_USER_EMAIL!,
        process.env.E2E_USER_PASSWORD!
    );
    await mainPage.assertUserIsLoggedIn();


    //Проверка доступности "Мои объявления"
    await mainPage.openMyAdsPage();
    await expect(page).toHaveURL("/my/advertisements");

    //Проверка отображения данных пользователя
    await mainPage.openUserMenuBtn();
    await mainPage.openMyProfilePage();
    await myProfilePage.assertNameIsNotEmpty();
    await myProfilePage.assertBirthdayIsNotEmpty();
    await myProfilePage.assertEmailIsNotEmpty();

    //Выход из аккаунта
    await mainPage.openUserMenuBtn();
    await mainPage.logoutFromAcc();
    await expect(page).toHaveURL("/auth/login");

});
