import Card from "./Card";

function Watches(){
    return(
        <>
            <h1>Watches</h1>
            <div className="new">
            <Card name ="Casio" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvJiaPxk-URJLk9z3ot2tLDX0ivkhAOUrsX4G3656-yg&s=10" price="50000"/>
            <Card name="Timex" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4Sdpn1oVz3W0nMi1MGiKPdpwG5Ml4YWUf-NGKPmLC-A&s=10" price="100000"/>
            <Card name="Rolex" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxKYjQVD_39zVdD8y6rtUTz_4NS7rsNZULoLiz00m1zA&s=10" price="280000"/>
            </div>
        </>
    )
}

export default Watches;