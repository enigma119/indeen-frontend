type Headwear = "kufi" | "hijab" | "hair";

export type PersonLook = {
  skin: string;
  /** Couleur du vêtement, puis de son côté à l'ombre. */
  garment: [string, string];
  headwear: Headwear;
  /** Couleur du kufi, du hijab ou des cheveux, puis de leur côté à l'ombre. */
  head: [string, string];
  hair?: string;
  beard?: string;
};

/**
 * Un personnage en buste, volontairement sans traits du visage.
 * Le point (0, 0) est au milieu de la base ; il mesure environ 240 de haut,
 * et le vêtement continue plus bas pour être caché par le décor.
 */
export function Person({ look }: { look: PersonLook }) {
  const { skin, garment, headwear, head, hair = "#2b1d18", beard } = look;
  const shoulders =
    "M-82 90V0C-84 -72 -72 -104 -34 -113Q0 -122 34 -113C72 -104 84 -72 82 0V90Z";

  return (
    <g>
      <path d={shoulders} fill={garment[0]} />
      <path
        d="M82 90V0C84 -72 72 -104 34 -113Q26 -115 18 -116Q46 -70 40 0V90Z"
        fill={garment[1]}
      />
      {headwear === "hijab" ? (
        <Hijab skin={skin} colors={head} />
      ) : (
        <>
          <path d="M-17 -140H17V-114Q0 -98 -17 -114Z" fill={skin} />
          <path
            d="M-17 -132Q0 -116 17 -132V-122Q0 -108 -17 -122Z"
            opacity=".18"
          />
          <path
            d="M-26 -114Q0 -86 26 -114L20 -119Q0 -98 -20 -119Z"
            fill={garment[1]}
          />
          <path d="M-3 -98H3V-44Q0 -38 -3 -44Z" fill={garment[1]} />
          <circle cx="-38" cy="-172" r="8" fill={skin} />
          <circle cx="38" cy="-172" r="8" fill={skin} />
          <path
            d="M-39 -178C-39 -226 39 -226 39 -178L34 -168H-34Z"
            fill={hair}
          />
          <path
            d="M-35 -186Q0 -200 35 -186V-166C35 -140 18 -126 0 -126S-35 -140 -35 -166Z"
            fill={skin}
          />
          {beard && (
            <path
              d="M-36 -176C-34 -160 -25 -156 -14 -157Q0 -163 14 -157C25 -156 34 -160 36 -176C41 -132 21 -112 0 -112S-41 -132 -36 -176Z"
              fill={beard}
            />
          )}
          {headwear === "kufi" ? (
            <Kufi colors={head} />
          ) : (
            <path
              d="M-40 -180C-46 -232 46 -236 41 -180C30 -192 20 -198 6 -199C-10 -198 -28 -196 -40 -180Z"
              fill={hair}
            />
          )}
        </>
      )}
    </g>
  );
}

function Kufi({ colors: [base, shade] }: { colors: [string, string] }) {
  return (
    <>
      <path
        d="M-40 -186C-42 -230 -24 -238 0 -238S42 -230 40 -186Q0 -202 -40 -186Z"
        fill={base}
      />
      <path
        d="M40 -186C42 -230 24 -238 8 -238Q28 -222 24 -193Q32 -190 40 -186Z"
        fill={shade}
      />
      <path
        d="M-40 -194Q0 -210 40 -194"
        fill="none"
        stroke={shade}
        strokeWidth="4"
      />
    </>
  );
}

function Hijab({
  skin,
  colors: [base, shade],
}: {
  skin: string;
  colors: [string, string];
}) {
  return (
    <>
      <path
        d="M0 -232C-40 -232 -50 -198 -48 -164C-46 -134 -66 -116 -62 -92C-34 -66 34 -66 62 -92C66 -116 46 -134 48 -164C50 -198 40 -232 0 -232Z"
        fill={base}
      />
      <path
        d="M0 -232C40 -232 50 -198 48 -164C46 -134 66 -116 62 -92Q44 -76 18 -73Q40 -120 34 -160C36 -200 22 -226 0 -232Z"
        fill={shade}
      />
      <path
        d="M0 -212C24 -212 33 -194 32 -170C31 -144 16 -128 0 -128S-31 -144 -32 -170C-33 -194 -24 -212 0 -212Z"
        fill={skin}
      />
      <path
        d="M-38 -128Q0 -92 44 -122"
        fill="none"
        stroke={shade}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </>
  );
}
