/** Hai người tuyết nắm tay nhau trên đồi, bên cây thông */
export function SnowCouple() {
  return (
    <svg viewBox="0 0 800 380" className="block w-full overflow-visible" aria-hidden>
      <path d="M-900 270C-600 210-250 300 0 262C120 214 230 236 330 252s230-40 470-20c300 30 600-40 900 20v150H-900z" fill="#FFE6EB" />

      {/* nhà nhỏ sáng đèn */}
      <g>
        <path d="M640 168h96v78h-96z" fill="#E8506A" />
        <path d="M622 172l66-54 68 54c4 6-2 10-8 8l-59-9-60 9c-6 2-11-3-7-8z" fill="#FFFEFA" />
        <path d="M712 118v-24h15v38z" fill="#A91F37" />
        <path d="M656 192h24v24h-24z" fill="#FFD978" /><path d="M668 192v24M656 204h24" stroke="#A91F37" strokeWidth="3" />
        <path d="M698 246v-38c0-12 24-12 24 0v38z" fill="#4A2C2A" /><circle cx="716" cy="226" r="2.500" fill="#FFC94D" />
      </g>

      {/* cây thông */}
      <g>
        <path d="M121 250h22v32h-22z" fill="#96593C" />
        <path d="M132 72c10 24 24 40 42 53-7 3-12 4-18 4 12 19 25 31 42 42-8 5-15 6-22 6 11 21 25 34 41 46-46 27-128 26-171 1 15-13 30-28 40-47-7 0-14-1-20-5 17-11 30-24 42-43-6 0-11-1-17-4 18-13 31-29 41-53z" fill="#1F7A55" />
        <path d="M100 132c22 11 44 11 65-1M84 180c32 16 66 15 98-1M69 226c42 17 86 16 128-1" stroke="#FFC94D" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M132 48l8 16 17 2-12 12 3 18-16-9-16 9 3-18-12-12 17-2z" fill="#FFC94D" />
        <circle cx="118" cy="150" r="7" fill="#D42C47" /><circle cx="152" cy="158" r="7" fill="#FF9FB3" /><circle cx="103" cy="205" r="7" fill="#FF9FB3" /><circle cx="138" cy="206" r="7" fill="#D42C47" /><circle cx="171" cy="209" r="7" fill="#FF9FB3" />
      </g>

      <path d="M-900 310c300-40 640 40 900-10c110-32 220-34 340-26 160 10 300-22 460 4c300 40 600-40 900 10v100H-900z" fill="#FFFEFA" />

      {/* người tuyết đội mũ xanh */}
      <g className="snow-left">
        <path d="M352 214c18 4 32 6 47 4M283 212c-16-6-26-16-34-30M259 198l-14 1" stroke="#96593C" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M318 176c36-2 58 28 56 62-2 36-26 56-58 56s-56-22-56-55 24-61 58-63z" fill="#FFFEFA" stroke="#F2A9B7" strokeWidth="3" />
        <path d="M318 98c27-1 45 18 45 43 0 26-19 42-45 42s-45-17-45-42c0-24 18-42 45-43z" fill="#FFFEFA" stroke="#F2A9B7" strokeWidth="3" />
        <path d="M276 124c2-52 78-56 86-2-28-9-58-8-86 2z" fill="#1F7A55" />
        <path d="M273 120c28-12 62-13 92-1 6 3 4 15-3 14-28-8-58-7-85 1-8 2-11-11-4-14z" fill="#2F9468" />
        <circle cx="318" cy="82" r="11" fill="#FFF8EF" stroke="#F2A9B7" strokeWidth="2" />
        <circle cx="308" cy="146" r="4.500" fill="#4A2C2A" /><circle cx="338" cy="146" r="4.500" fill="#4A2C2A" />
        <path d="M324 151l24 7-23 6c-5-3-5-10-1-13z" fill="#FF8B3D" />
        <path d="M309 166c5 5 12 6 18 4" stroke="#4A2C2A" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M280 174c24 13 52 13 76 0 7 3 8 13 2 17-26 13-54 13-80 0-6-4-5-14 2-17z" fill="#D42C47" />
        <path d="M288 190l22 6-5 44-22-5z" fill="#B72039" />
        <circle cx="322" cy="222" r="4.500" fill="#4A2C2A" /><circle cx="322" cy="246" r="4.500" fill="#4A2C2A" />
      </g>

      {/* người tuyết đeo bịt tai hồng */}
      <g className="snow-right">
        <path d="M448 220c-18 4-32 3-49-2M514 220c14-6 24-15 31-28M535 206l14 3" stroke="#96593C" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M482 188c32 0 52 26 51 56-1 32-23 51-51 51s-51-20-51-50 19-57 51-57z" fill="#FFFEFA" stroke="#F2A9B7" strokeWidth="3" />
        <path d="M480 118c24 0 41 17 41 39s-17 38-41 38-41-15-41-38 17-39 41-39z" fill="#FFFEFA" stroke="#F2A9B7" strokeWidth="3" />
        <path d="M439 152c2-52 80-52 82 0" stroke="#D42C47" strokeWidth="7" fill="none" strokeLinecap="round" />
        <circle cx="438" cy="157" r="14" fill="#FF8FA3" /><circle cx="522" cy="157" r="14" fill="#FF8FA3" />
        <circle cx="462" cy="157" r="4.500" fill="#4A2C2A" /><circle cx="490" cy="157" r="4.500" fill="#4A2C2A" />
        <path d="M476 162l-23 7 22 6c5-3 5-10 1-13z" fill="#FF8B3D" />
        <path d="M472 179c6 3 12 2 17-3" stroke="#4A2C2A" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M447 187c21 11 46 11 67 0 7 3 7 12 2 16-23 11-48 11-71 0-6-4-5-13 2-16z" fill="#1F7A55" />
        <path d="M490 203l20-6 6 38-21 6z" fill="#165C40" />
        <circle cx="474" cy="228" r="4.500" fill="#4A2C2A" /><circle cx="474" cy="251" r="4.500" fill="#4A2C2A" />
      </g>

      <path d="M-900 350h900v-20c180-46 330-34 470-32 130 2 220-18 330-4c300 30 600-20 900 0v90H-900z" fill="#FFFEFA" />
    </svg>
  )
}
