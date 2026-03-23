import { Locator, Page } from "@playwright/test";
import {BasePage} from "../basePage";

export class CreateNewAdPage extends BasePage {
    protected pageName = "Создание нового объявления";

    readonly newAdTitle: Locator;
    readonly adName: Locator;
    readonly adDescription: Locator;
    readonly adPhoto: Locator;
    readonly submitButton: Locator;

    constructor(page: Page) {
        super(page);
        this.newAdTitle = page.getByRole("heading", { name: "Новое объявление" });
        this.adName = page.locator("[data-marker=\"title-input\"]");
        this.adDescription = page.locator("[data-marker=\"description-input\"]");
        this.adPhoto = page.locator("[data-marker=\"add-photo-button\"]");
        this.submitButton = page.locator("[data-marker=\"submit-button\"]"); 
    }

    protected root(): Locator {
        return this.newAdTitle;
    }

    async submitNewAd() {
        await this.submitButton.click();
    }

    async fillAdName(str: string) {
        await this.adName.fill(str);
    }

    async fillAdDescription(str: string) {
        await this.adDescription.fill(str);
    }

    async uploadPhoto(filePath: string) {
        const fileChooserPromise = this.page.waitForEvent("filechooser");
    
        await this.adPhoto.click();
    
        const fileChooser = await fileChooserPromise;
        await fileChooser.setFiles(filePath);
    }
    
}
