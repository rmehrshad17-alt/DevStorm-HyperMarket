export function PromotionalImages(props){
    return`
        <div id="holder" style="height:390px">
            <div id="PromotionalPicture">
                <div class="picture" id="${props.rowId}">
                    <img src="/src/assets/Images/${props.data}">
                </div>
            </div>
        </div>
    `
}