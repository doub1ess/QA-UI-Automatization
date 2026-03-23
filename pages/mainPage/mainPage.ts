import { Locator, Page, expect } from "@playwright/test";
import {BasePage} from "../basePage";

export class MainPage extends BasePage {
    protected pageName = "Главная страница";

    readonly header: Locator;
    readonly mobileMenuButton: Locator;
    readonly loginButtonDesktop: Locator;
    readonly loginButtonMobile: Locator;
    readonly myAdsBtn: Locator;
    readonly userMenuBtn: Locator;
    readonly loginModal: Locator;
    readonly searchInput: Locator;
    readonly findError: Locator;
    readonly gridContainer: Locator;
    readonly myProfileBtn: Locator;
    readonly logoutButtonDesktop: Locator;
    readonly createAdBtnDesktop: Locator;
    readonly searchAdCardTitle: Locator;

    constructor(page: Page) {
        super(page);
        this.header = page.locator("header");
        this.mobileMenuButton = page.locator("[data-marker=\"mobile-menu-button\"]");
        this.loginButtonDesktop = page.locator("[data-marker=\"login-button-desktop\"]");
        this.loginButtonMobile = page.locator("[data-marker=\"login-button-mobile\"]");
        this.myAdsBtn = page.locator("[data-marker=\"my-ads-link\"]");
        this.userMenuBtn = page.locator("[data-marker=\"user-menu-button\"]");
        this.loginModal = page.locator("[data-marker=\"login-modal-content\"]");
        this.searchInput = page.locator("[data-marker=\"search-input\"]");
        this.findError = page.getByRole("heading", { name: "Ничего не найдено" });
        this.gridContainer = page.locator(".grid.grid-cols-1");
        this.myProfileBtn = page.locator("[data-marker=\"profile-link\"]");
        this.logoutButtonDesktop = page.locator("[data-marker=\"logout-button\"]");
        this.createAdBtnDesktop = page.locator("[data-marker=\"create-ad-button-desktop\"]");
        this.searchAdCardTitle = page.locator("[data-marker=\"ad-card-title\"]");
    }

    protected root(): Locator {
        return this.header;
    }

    async openMainPage() {
        await this.page.goto("/");
        await this.waitForOpen();
    }

    async openMyAdsPage() {
        await this.myAdsBtn.click();
    }

    async openMyProfilePage() {
        await this.myProfileBtn.click();
    }

    async openLoginDesktop() {
        await this.loginButtonDesktop.click();
    }
    async openLoginMobile() {
        await this.loginButtonMobile.click();
    }

    async logoutFromAcc() {
        await this.logoutButtonDesktop.click();
    }

    async openUserMenuBtn() {
        await this.userMenuBtn.click();
    }

    async searchAds() {
        await this.searchInput.fill("абвгд 123");
        await this.page.keyboard.press("Enter");
    }

    async searchMyAd(str: string) {
        await this.searchInput.fill(str);
        await this.page.keyboard.press("Enter");
    }

    async createAd() {
        await this.createAdBtnDesktop.click();
    }

    async assertNoAdsFound() {
        await expect(
            this.gridContainer,
            "Объявления должны отсутствовать")
            .toHaveCount(0);
    }

    async assertAdExistInSearch(adName: string) {
        await expect(
            this.searchAdCardTitle.filter({ hasText: adName.slice(0, 20) }),
            "Объявление не найдено в списке"
        ).toBeVisible();
    }

    async assertUserIsLoggedIn() {
        await expect(
            this.userMenuBtn,
            "Пользователь не авторизован")
            .toBeVisible();
    }

    async assertFindErrorIsVisible() {
        await expect(
            this.findError, 
            "Ошибка для поиска не отображается")
            .toBeVisible();
    }
}
