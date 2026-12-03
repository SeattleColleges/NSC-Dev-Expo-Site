import Svg, {
  Circle, Defs, G, LinearGradient, Path, Pattern, Rect, Stop,
} from 'react-native-svg';

/** Exploded view of an application: interface, components, and circuit board. */
export default function HeroArtwork() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 520 380" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id="backdrop" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <Stop offset="0" stopColor="#10384A" />
          <Stop offset="1" stopColor="#081E32" />
        </LinearGradient>
        <LinearGradient id="glass" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <Stop offset="0" stopColor="#E5FFEA" />
          <Stop offset="0.55" stopColor="#96DBBC" />
          <Stop offset="1" stopColor="#5CBBAE" />
        </LinearGradient>
        <Pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <Path d="M24 0H0V24" stroke="#74BAD0" strokeOpacity="0.19" fill="none" />
          <Circle cx="0" cy="0" r="1.6" fill="#91D9E4" opacity="0.4" />
        </Pattern>
      </Defs>

      <Rect width="520" height="380" fill="url(#backdrop)" />
      <Rect width="520" height="380" fill="url(#grid)" />
      <Path d="M22 38V22H38 M482 22H498V38 M498 342V358H482 M38 358H22V342"
        stroke="#75A9AE" strokeWidth="1.5" fill="none" />

      <G transform="translate(69 241) matrix(1 -0.37 0.71 0.49 0 0)">
        <Rect width="266" height="169" rx="8" y="9" fill="#103E48" stroke="#499C95" strokeWidth="1.4" />
        <Rect width="266" height="169" rx="8" fill="#194954" stroke="#80CAB2" strokeWidth="1.6" />
        <G fill="none" stroke="#74AC94" strokeWidth="1.6">
          <Path d="M12 25H84L97 38H121 M12 36H76L89 49H121 M12 116H66L88 94H119 M12 126H70L92 104H119 M146 20V43 M159 20V43 M144 103V145H105 M157 103V153H108 M169 65H203L218 50H254 M169 76H208L223 61H254 M167 90H195L214 109H250" />
          <Rect x="117" y="42" width="57" height="61" rx="4" />
          <Rect x="124" y="49" width="43" height="47" rx="2" />
        </G>
        {[19, 35, 51, 67, 83].map(x => <Rect key={x} x={x} y="151" width="9" height="10" rx="1" fill="#B6CC8A" />)}
      </G>

      <G stroke="#A2DCCD" strokeWidth="1.2" strokeDasharray="3 5" fill="none" opacity="0.7">
        <Path d="M75 146V238 M331 50V145 M450 136V225 M194 231V320" />
      </G>
      <G transform="translate(69 195) matrix(1 -0.37 0.71 0.49 0 0)">
        <Rect y="7" width="266" height="169" rx="8" fill="#12636B" stroke="#53B7AD" />
        <Rect width="266" height="169" rx="8" fill="#237E80" stroke="#96DDC4" strokeWidth="1.7" />
        <G stroke="#94CFB6" fill="#2D8986">
          <Rect x="16" y="16" width="94" height="75" rx="4" />
          <Rect x="124" y="16" width="124" height="28" rx="4" />
          <Rect x="124" y="54" width="124" height="36" rx="4" />
          <Rect x="16" y="101" width="232" height="51" rx="4" />
        </G>
        <Path d="M35 119H91 M35 130H117 M140 125H222" stroke="#B8DEC2" strokeWidth="3" strokeLinecap="round" />
      </G>

      <G transform="translate(69 146) matrix(1 -0.37 0.71 0.49 0 0)">
        <Rect y="7" width="266" height="169" rx="8" fill="#47998B" stroke="#8CC9B8" />
        <Rect width="266" height="169" rx="8" fill="url(#glass)" stroke="#CDFFDD" strokeWidth="2" />
        <Path d="M0 28H266" stroke="#4F9C8E" />
        {[14, 24, 34].map(x => <Circle key={x} cx={x} cy="15" r="2.8" fill="#348477" />)}
        <Rect x="14" y="41" width="152" height="113" rx="5" fill="#163C46" />
        <Path d="m60 73-22 23 22 22 m53-45 22 23-22 22 M98 62l-22 70"
          fill="none" stroke="#B5F6CC" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <Rect x="180" y="43" width="68" height="48" rx="4" fill="#7BBBA7" />
        <Path d="m188 80 17-19 10 9 11-15 14 17" stroke="#296E66" strokeWidth="3" fill="none" />
        <Path d="M182 105H244 M182 117H231 M182 129H239" stroke="#418F83" strokeWidth="4" strokeLinecap="round" />
      </G>
    </Svg>
  );
}
