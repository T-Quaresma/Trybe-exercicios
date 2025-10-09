import Card from "./Card";

function cityList() {
    const cities = [
        {
            city: "Tóquio",
            country: "Japão",
            imageUrl: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%2Fid%2FOIP.y0jE1ZAK8qJM4-H3iCESQgHaEG%3Fcb%3D12%26pid%3DApi&f=1&ipt=414d423f54221b8c34ba0b8f92269f352e466616a570edad4f7344b5ddb21231&ipo=images",
            visited: false,
        },
        {
            city: "Paris",
            country: "França",
            imageUrl: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.1Th63w6lT_jgScr3UXucTgHaEK%3Fcb%3D12%26pid%3DApi&f=1&ipt=ec6383af15f05b923c45b48bedd6ca85feebe8a9b489ce1ad354e216843b540d&ipo=images",
            visited: true,
        },
        {
            city: "Nova York",
            country: "EUA",
            imageUrl: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.wallpapersden.com%2Fimage%2Fdownload%2Fnew-york-city-buildings-at-day-sunlight_am5samuUmZqaraWkpJRpamVlrWdnZWs.jpg&f=1&nofb=1&ipt=34df9769a72c2c39a77db765debe112d8e06f44fc5070141ffd3aa028ac369a3",
            visited: false,
        },
        {
            city: "Rio de Janeiro",
            country: "Brasil",
            imageUrl: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.i0Sm42kWq9IN7bkcfAPuxwHaEK%3Fpid%3DApi&f=1&ipt=60ecb013efd1386aa2a3f54d57700c7c7f7763ceee3fcd66c69ff6483a6453f4",
            visited: true,
        },
        {
            city: "Londres",
            country: "Reino Unido",
            imageUrl: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse2.mm.bing.net%2Fth%2Fid%2FOIP.CmFUI2mus6uMZ7XQpVX2dAHaEo%3Fcb%3D12%26pid%3DApi&f=1&ipt=46a6d71e89f2424d0ac5238c703f5f5521431f5e0bc34ee7197b28abc475380a&ipo=images",
            visited: false,
        },
    ];
    return (
        <div>
            {cities.map((temporaryVariable) => (
                <Card key={temporaryVariable.city} cityInfo={temporaryVariable} />
            ))};
        </div>
    );
}

export default cityList;