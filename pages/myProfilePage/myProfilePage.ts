import { Locator, Page, expect } from "@playwright/test";
import {BasePage} from "../basePage";
// import { eventLoopUtilization } from "perf_hooks";

export class MyProfilePage extends BasePage {
    protected pageName = "Мой профиль";

    readonly myProfileTitle: Locator;
    readonly nameSection: Locator;
    readonly birthdaySection: Locator;
    readonly emailSection: Locator;

    constructor(page: Page) {
        super(page);
        this.myProfileTitle = page.getByRole("heading", { name: "Профиль и настройки" });
        this.nameSection = page.locator("h2.text-2xl.font-bold");
        this.birthdaySection = page.locator("div.mb-3:has-text(\"Дата рождения: \") span.text-sm.text-gray-900");
        this.emailSection = page.locator("div.mb-3:has-text(\"Email: \") span.text-sm.text-gray-900");
    }

    protected root(): Locator {
        return this.myProfileTitle;
    }

    async assertNameIsNotEmpty() {
        await expect(
            this.nameSection,
            "Имя не отображается")
            .not.toBeEmpty();
    }

    async assertBirthdayIsNotEmpty() {
        await expect(
            this.birthdaySection,
            "Дата рождения не отображается")
            .not.toBeEmpty();
    }

    async assertEmailIsNotEmpty() {
        await expect(
            this.emailSection,
            "Email не отображается")
            .not.toBeEmpty();
    }
}
