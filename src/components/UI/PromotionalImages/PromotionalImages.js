export function PromotionalImages(props){
    return`
        <div id="holder">
            <div id="PromotionalPicture">
                <div class="picture" id="${props.rowId}">
                    <img src="/src/assets/Images/${props.data}">
                </div>
            </div>
        </div>
    `
}