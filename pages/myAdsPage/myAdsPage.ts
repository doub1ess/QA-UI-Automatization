import { Locator, Page, expect } from "@playwright/test";
import {BasePage} from "../basePage";

export class MyAdsPage extends BasePage {
    protected pageName = "Мои объявления";

    readonly emptyStateTitle: Locator;
    readonly myAdsTitle: Locator;
    readonly myAdCardTitle: Locator;
    readonly myAdCardDescription: Locator;
    readonly myAdCardPhoto: Locator;

    constructor(page: Page) {
        super(page);
        this.myAdsTitle = page.locator("[data-marker=\"my-ads-title\"]");
        this.emptyStateTitle = page.locator("[data-marker=\"empty-state-title\"]");
        this.myAdCardTitle = page.locator("[data-marker=\"my-ad-card-title\"]");
        this.myAdCardDescription = page.locator("[data-marker=\"my-ad-card-description\"]");
        this.myAdCardPhoto = page.getByAltText(/фото/);
    }

    protected root(): Locator {
        return this.myAdsTitle;
    }

    async assertAdExistInMyAds(adName: string) {
        await expect(
            this.myAdCardTitle.filter({ hasText: adName.slice(0, 20) }),
            "Объявление не найдено в списке"
        ).toBeVisible();
    }

    async assertRequiredFields() {
        const latestAdTitle = this.myAdCardTitle.last();
        const latestAdDescription = this.myAdCardDescription.last();
        const latestAdPhoto = this.myAdCardPhoto.last();

        await expect(
            latestAdTitle,
            "Нет названия")
            .toBeVisible();

        await expect(
            latestAdDescription,
            "Нет описания")
            .toBeVisible();

        await expect(
            latestAdPhoto,
            "Нет фото")
            .toBeVisible();
    }

    async assertEmptyStateTitleIsVisible() {
        await expect(
            this.emptyStateTitle,
            "Заголовок заглушки отсутствия объявлений не отображается")
            .toBeVisible();
    }
}
