import Card from "./Card"

function Mobile(){
    return(
        <>
        <h1>Mobiles</h1>
        <div className="new">
            <Card name ="IPhone 18" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnTxyJ7y15Ng_nLLx2q3iPETSl9Enk7eraoUtvL18u5g&s" price="500000"/>
            <Card name="Samsung" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa9HWd8UIO9d_d3LrVTLTn1fJToRcP2KhiaebqdZa1wg&s=10" price="30000"/>
            <Card name="Redmi" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcm-10KENhU6d826Ix8vZC68meEQVKwIj__Hyk8ezIqA&s=10" price="60000"/>
            </div>
        </>
    )
}

export default Mobile;