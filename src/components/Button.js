function Button({MoreImages}){
    return (
        <td>
            {<img src={MoreImages.picture} />}{MoreImages.name}
        </td>
    )
}

export default Button;