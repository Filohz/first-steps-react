import { CSSProperties } from "react";

const firstName = "Jorge";
const lastName = "Roco";

const favoriteGames = ["Fifa", "Metal gear", "the last of us"];

const isActive = false;

const address = {
  zipcode: "ABC-123",
  country: "Canada",
};

const myStyles: CSSProperties = {
          backgroundColor: "blue",
          borderRadius: 10,
          padding: 10,
          color:'white',
        };

export function MyAwesomeApp() {
  return (
    <>
      <h1>{firstName}</h1>
      <h3>{lastName}</h3>
      <p>{favoriteGames.join(", ")}</p>
      <h1>{isActive ? "activo" : "No activo"}</h1>
      <p style={myStyles}
       
      >
        {JSON.stringify(address)}
      </p>
    </>
  );
}

// export const MyAwesomeApp2 = () => {
//   const firstName = 'Jorge';
//   const lastName = 'Roco';
//   return(
//     <>
//       <h1>{firstName}</h1>
//       <h3>{lastName}</h3>
//     </>
//   )
// };
