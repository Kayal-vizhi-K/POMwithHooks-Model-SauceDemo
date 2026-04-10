export class inventoryPage{
    constructor(page){
        this.page =page;
        this.item = '#item_1_title_link';

    }
    async addToCart(){
        this.page.locator(this.item).click();
    }
}