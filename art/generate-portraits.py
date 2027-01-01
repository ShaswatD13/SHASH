"""Draw original, stylized SVG character busts from hand-authored designs.
No movie stills, official logos, stock images, or network dependencies.
"""
import json
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'assets' / 'portraits'
SKIN = dict(light='#d7a77f', warm='#a97451', dark='#815134', pale='#d7cbbb', green='#8b9f62', gray='#899093', tan='#a78b6b', red='#aa4445', blue='#6485aa', purple='#8e729c', gold='#cda862', orange='#c57b41', silver='#b1c4cb')
HAIR = dict(black='#25262a', brown='#57403a', red='#a55439', blond='#ccaa63', white='#e9e1cd', gray='#9b9690', gold='#bea04f')
INK = '#28252a'

def mix(a, b, amount=.5):
    a, b = a.lstrip('#'), b.lstrip('#')
    return '#'+''.join(f'{round(int(a[i:i+2],16)*(1-amount)+int(b[i:i+2],16)*amount):02x}' for i in (0,2,4))

def draw(entry, name):
    id, skin_key, hair, hair_key, suit, accent, head, detail, emblem = entry
    skin, hair_ink, suit, accent=SKIN[skin_key],HAIR[hair_key],'#'+suit,'#'+accent
    shadow=mix(skin,INK,.28); shade=mix(suit,INK,.45); bright=mix(accent,'#ffffff',.32)
    items=[]
    def path(d,fill='none',stroke=INK,w=1.8):
        items.append(f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')
    def ellipse(x,y,rx,ry,fill,stroke=INK,w=1.8):
        items.append(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{fill}" stroke="{stroke}" stroke-width="{w}"/>')
    def circle(x,y,r,fill,stroke=INK,w=1.8): ellipse(x,y,r,r,fill,stroke,w)
    def rect(x,y,w,h,fill,stroke=INK,sw=1.8,rx=0):
        items.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
    def line(d,color=INK,w=1.8): path(d,'none',color,w)
    def eye(x,y=76,color=INK):
        path(f'M{x-8} {y} q8 -6 16 0 q-8 5 -16 0Z','#e9dfcc',INK,1.1)
        ellipse(x,y,2.4,3,color,'none',0)
    def angular_eye(x,y,flip=1,color='#e8f5ec'):
        path(f'M{x-10} {y-3*flip} L{x+10} {y+3*flip} L{x+7} {y+9} L{x-8} {y+6}Z',color,INK,1.4)
    # A uniform warm-paper studio backdrop is independent of game rarity.
    items.append('<defs><linearGradient id="paper" x2="0" y2="1"><stop stop-color="#fff2dd"/><stop offset="1" stop-color="#d6b597"/></linearGradient><pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="0.8" fill="#a76939" opacity=".18"/></pattern></defs>')
    rect(0,0,240,180,'url(#paper)','none',0)
    rect(0,0,240,180,'url(#dots)','none',0)
    circle(120,81,67,'#f5ddbc','#bfa187',1.4)
    circle(120,81,61,'none','#d6b797',1)
    line('M12 34 H45 M12 34 V64 M195 34 H228 V64 M12 145 H43 M228 145 H197','#b99573',1)
    # Distinct equipment silhouettes behind the body.
    if detail in ('cape','highcape','beardcape','hoodcape'):
        path('M87 91 60 73 50 160 27 180 212 180 190 160 180 73 151 93Z',accent)
        path('M60 73 76 117 53 180 28 180 50 160Z',mix(accent,INK,.35),'none',0)
        if detail=='highcape':
            path('M66 111 62 49 91 86 120 124 149 86 178 49 174 111 180 180 60 180Z',accent)
    if detail=='wings':
        for s in (-1,1):
            x=120+s*29
            path(f'M{x} 121 L{120+s*103} 37 L{120+s*110} 77 L{120+s*95} 118 L{120+s*45} 157Z',accent)
            for n in range(4):
                line(f'M{120+s*(40+n*12)} {117-n*13} L{120+s*(72+n*9)} {66+n*10}',shade,3)
    if detail=='bow':
        line('M55 12 Q18 84 55 159',INK,6); line('M55 12 V159','#a38b74',1)
        path('M161 86 175 22 184 26 178 91Z',shade)
        line('M169 32 l-5 -11 M177 34 l10 -12',accent,4)
    if detail=='swords':
        for s in (-1,1):
            line(f'M{120+s*20} 118 L{120+s*65} 18',INK,7)
            line(f'M{120+s*54} 42 L{120+s*76} 54',accent,5)
    if detail=='tentacles':
        for s in (-1,1):
            line(f'M{120+s*32} 154 Q{120+s*109} 143 {120+s*104} 69 Q{120+s*95} 24 {120+s*72} 39',shade,13)
            line(f'M{120+s*104} 81 L{120+s*103} 56 L{120+s*88} 47',accent,4)
    if detail=='branches':
        path('M62 166 44 89 55 92 43 46 65 66 78 107 88 157Z',shade)
        path('M180 165 191 89 179 93 196 41 172 59 161 121 151 164Z',shade)
    if detail=='lightning':
        for s in (-1,1):
            path(f'M{120+s*95} 15 {120+s*69} 57 {120+s*85} 55 {120+s*57} 107 {120+s*104} 49 {120+s*82} 47Z',bright,'#be893a',1)
    if detail=='flame':
        path('M58 164 Q35 114 56 90 L63 118 Q50 55 86 27 L88 61 Q108 23 119 6 L135 60 155 29 Q187 65 175 112 L188 85 Q207 134 177 169Z',accent,'#593b44',2)
    if detail=='sand':
        for x,y in [(49,59),(58,34),(194,57),(184,38),(43,108),(199,107)]:
            circle(x,y,4,'#c7ac75','none',0)
    # Shoulders and jacket. The central figure is deliberately large and readable at 96px.
    broad=detail=='broad'
    path(f'M120 108 Q{100 if broad else 98} 121 {72 if broad else 82} 122 L{36 if broad else 52} 139 Q{28 if broad else 42} 156 38 180 H202 Q{212 if broad else 198} 155 {204 if broad else 188} 139 L{168 if broad else 158} 122 Q139 120 120 108Z',suit,INK,2.3)
    path('M120 122 94 131 68 144 59 180 H38 L47 147 83 127Z',shade,'none',0)
    path('M118 124 153 129 183 144 194 180 H178 L165 151Z',mix(suit,'#ffffff',.15),'none',0)
    path('M103 97 101 121 Q120 138 139 121 L137 97Z',skin)
    path('M103 107 103 120 Q114 132 120 130 L120 109Z',shadow,'none',0)
    if detail in ('armor','broad','metalarm','eternal','beardarmor','uniform'):
        path('M51 142 80 126 99 131 89 149 67 157 46 153Z',mix(suit,'#ffffff',.17))
        path('M189 142 160 126 141 131 151 149 173 157 194 153Z',mix(suit,'#ffffff',.17))
        line('M87 151 101 166 H139 L153 151',accent,3)
        line('M74 166 V180 M166 166 V180',shade,3)
        if detail=='metalarm':
            path('M51 142 76 131 83 158 70 180 H38 L43 154Z','#b6b8b6')
            line('M45 153 79 144 M43 163 76 154 M43 173 73 164','#676b70',2)
        if detail=='eternal':
            circle(120,152,15,'none',accent,2);circle(120,152,8,'none',accent,1)
            line('M50 142 L85 159 L120 171 155 159 190 142',accent,2)
    else:
        path('M74 132 100 127 119 148 140 127 167 132 138 158 120 149 102 159Z',shade,'none')
        line('M82 136 103 155 120 150 137 155 158 136',accent,2)
    if detail in ('tie','mustachetie'):
        path('M100 126 120 148 140 126 132 168 108 168Z','#e2d7c5')
        path('M120 137 127 144 124 151 130 178 110 178 116 151 113 144Z',accent)
    if detail in ('robe','scarf'):
        path('M89 125 148 134 159 144 90 158 75 146Z',accent)
        line('M80 145 143 137 M91 151 150 141',shade,1.7)
    if detail in ('hoodcape','hood'):
        path('M85 94 68 111 77 150 102 133 120 150 142 132 165 150 173 109 155 94Z',shade)
    if detail=='fur':
        path('M68 131 72 119 89 124 98 122 102 147 91 141 79 150 66 142 55 154 44 148Z',accent)
        path('M172 131 168 119 151 124 142 122 138 147 149 141 161 150 174 142 185 154 196 148Z',accent)
    if detail in ('necklace','neckrings','beads'):
        line('M94 123 Q120 145 146 123',accent,4)
        for n in range(7):
            x=96+n*8; y=126+(3-abs(3-n))*3
            path(f'M{x-3} {y} {x+3} {y} {x} {y+9}Z',accent,INK,1)
    if detail=='rings':
        for x in (66,174):
            for n in range(5): ellipse(x,140+3*n,13,4,'none',accent,2)
    if detail=='spacesuit':
        ellipse(120,129,34,12,'#ad9d85',INK,2)
    # Torso emblems are simplified, original geometry.
    cx,cy=120,157
    if emblem in ('star','sun'):
        import math
        n=5 if emblem=='star' else 8
        pts=[]
        for k in range(n*2):
            angle=-math.pi/2+k*math.pi/n; r=10 if k%2==0 else 4
            pts.append(f'{cx+math.cos(angle)*r:.1f},{cy+math.sin(angle)*r:.1f}')
        items.append(f'<polygon points="{" ".join(pts)}" fill="{bright}" stroke="{INK}" stroke-width="1.1"/>')
    if emblem in ('ring','reactor','eye','target'):
        circle(cx,cy,10,shade,accent,2);circle(cx,cy,5,bright,INK,1)
    if emblem=='gem': path('M120 147 128 155 120 166 112 155Z',bright)
    if emblem=='bolt': path('M121 146 112 157 119 157 116 168 130 154 123 154Z',bright)
    if emblem=='moon': path('M124 146 A11 11 0 1 0 130 163 Q112 166 124 146Z',bright)
    if emblem=='heart': path('M120 151 Q108 141 108 154 Q109 160 120 168 Q131 160 132 154 Q132 141 120 151Z',bright)
    if emblem in ('wing','arrow','spear','hammer','panther','spider','hourglass','skull','four','cross','dragon','leaf'):
        symbols=dict(wing='M105 151 120 157 135 151 129 162 120 165 111 162Z',arrow='M120 146 130 156 124 156 124 167 116 167 116 156 110 156Z',spear='M120 145 126 158 121 158 121 170 119 170 119 158 114 158Z',hammer='M109 147 H131 V156 H123 V167 H117 V156 H109Z',panther='M108 147 115 151 125 151 132 147 131 160 120 167 109 160Z',spider='M120 148 123 153 128 149 130 151 124 155 131 158 130 160 124 159 127 165 124 166 120 162 116 166 113 165 116 159 110 160 109 158 116 155 110 151 112 149 117 153Z',hourglass='M110 148 H130 L123 157 130 166 H110 L117 157Z',skull='M111 149 Q120 143 129 149 L129 158 125 164 115 164 111 158Z',four='M123 146 111 158 V161 H121 V166 H125 V161 H130 V157 H125 V146Z',cross='M116 145 H124 V153 H132 V161 H124 V169 H116 V161 H108 V153 H116Z',dragon='M109 163 Q108 150 124 147 L131 151 124 154 Q116 154 118 160 L126 156 129 164 120 168Z',leaf='M108 164 Q108 148 132 146 Q130 163 108 164Z')
        path(symbols[emblem],bright,INK,1)
    if detail=='shield':
        circle(67,156,23,accent);circle(67,156,17,'#d3c4ae');circle(67,156,12,suit)
        path('M67 146 70 153 78 153 72 158 74 165 67 161 60 165 62 158 56 153 64 153Z','#ede7da',INK,1)
    # Portrait head/hair, with geometric shadow shapes and expressive brows.
    # Rear hair silhouette.
    if hair in ('long','wild','braids','afro','bun'):
        if hair=='afro':
            for x,y,r in [(83,58,19),(88,39,21),(108,30,23),(133,30,23),(152,39,20),(160,58,18),(83,79,15),(157,79,15)]:
                circle(x,y,r,hair_ink)
        elif hair=='bun':
            circle(120,27,18,hair_ink)
        else:
            path('M84 42 Q95 21 119 23 Q147 20 160 48 L165 111 152 130 140 110 97 110 83 132 76 107Z',hair_ink)
            line('M86 53 80 107 M151 53 159 107',mix(hair_ink,'#bba383',.35),2)
    if skin_key=='blue' and id=='the-watcher':
        face='M85 54 Q85 17 120 16 Q155 17 155 54 L150 95 137 119 120 124 103 119 90 95Z'
    else:
        face='M88 56 Q88 31 120 30 Q152 31 152 56 L149 91 140 109 120 120 100 109 91 91Z'
    ellipse(89,80,6,11,skin);ellipse(151,80,6,11,skin)
    if head=='pointears':
        path('M90 84 74 60 76 88 93 96Z',skin);path('M150 84 166 60 164 88 147 96Z',skin)
    path(face,skin,INK,2.4)
    path('M120 31 Q146 31 151 56 L148 91 140 109 120 120 111 110 132 95 133 68Z',shadow,'none',0)
    path('M94 59 103 42 121 42 124 69 115 85 96 86Z',mix(skin,'#fff1d9',.16),'none',0)
    # Face features and varied hair.
    line('M96 69 Q105 64 113 68 M127 68 Q135 64 144 69',hair_ink,2.8)
    eye(105);eye(135)
    path('M120 76 116 91 124 92',shadow,INK,1.2)
    line('M110 102 Q120 106 130 101',mix(skin,INK,.7),1.7)
    if hair in ('short','crop','graytemple','long','wild','braids','bun','afro'):
        if hair=='crop':
            path('M88 60 88 46 Q91 30 120 29 Q148 30 152 45 L151 59 140 45 104 44 96 53Z',hair_ink)
        elif hair=='wild':
            path('M84 62 78 40 91 45 84 22 103 31 110 15 122 28 139 17 140 33 159 29 152 45 163 44 153 63 140 43 119 40 98 52Z',hair_ink)
        elif hair=='afro':
            path('M86 55 Q82 41 96 38 Q101 27 120 34 Q139 27 146 38 Q158 40 154 55 140 46 119 48 101 47 86 55Z',hair_ink)
        elif hair=='braids':
            path('M86 58 Q86 33 120 29 Q154 33 154 58 L140 45 120 40 101 46Z',hair_ink)
            for x in (89,95,145,151):
                line(f'M{x} 52 Q{x+(-4 if x<120 else 4)} 82 {x} 113',hair_ink,5)
                line(f'M{x} 61 V105',mix(hair_ink,'#c39a6e',.35),1)
        else:
            path('M88 59 Q80 24 119 25 Q153 24 155 56 L144 45 Q126 46 115 37 Q104 51 92 58Z',hair_ink)
            line('M96 42 Q111 29 136 34',mix(hair_ink,'#d2ba93',.35),2)
            if hair=='graytemple':
                path('M88 58 89 44 97 43 94 58Z','#c5bdb1','none',0)
                path('M145 50 153 47 152 62 146 60Z','#c5bdb1','none',0)
    if detail in ('goatee','beardcape','beardarmor','mustachetie') or id in ('thor','bucky-barnes','doctor-strange','star-lord','wolverine','kang-the-conqueror'):
        if detail in ('beardcape','beardarmor') or id in ('thor','wolverine'):
            path('M92 88 105 99 110 93 120 98 130 93 137 100 148 88 143 111 120 124 97 111Z',hair_ink)
            line('M107 103 Q120 106 133 103',skin,1.4)
        else:
            path('M106 97 120 94 134 97 130 101 120 99 110 101Z',hair_ink,'none')
            if detail!='mustachetie': path('M111 109 120 105 129 109 120 117Z',hair_ink,'none')
    if detail in ('tattoos','facepaint','scar','alien','chin'):
        if detail=='tattoos':
            line('M95 56 108 61 101 69 M140 52 130 61 139 68 M98 85 111 93 M142 85 129 93','#a6423e',3)
            line('M77 139 95 155 M163 139 145 155','#a6423e',4)
        if detail=='facepaint':
            path('M91 65 108 61 120 66 132 61 149 65 143 87 133 82 120 85 107 82 97 87Z',mix(accent,INK,.6),'none')
            angular_eye(105,74,-1);angular_eye(135,74,1)
        if detail=='scar': line('M101 55 107 68 103 81 109 92',mix(skin,INK,.4),1.8)
        if detail=='alien': line('M96 83 106 95 M144 83 134 95 M116 103 L124 103',INK,2)
        if detail=='chin':
            for x in range(105,136,6): line(f'M{x} 105 L{x+2} 115',mix(skin,INK,.5),1)
    # Face accessories and iconic helmet profiles.
    if head=='glasses':
        rect(94,69,23,15,'#d9d5c5',INK,1.8,4);rect(123,69,23,15,'#d9d5c5',INK,1.8,4)
        line('M117 74 H123 M89 73 H94 M146 73 H151',INK,2);eye(105);eye(135)
    if head=='patch':
        path('M88 60 153 85', 'none', INK,3);ellipse(105,75,11,10,INK)
    if head in ('goggles','domino'):
        path('M91 67 111 64 120 70 129 64 149 67 146 84 127 86 120 79 113 86 94 84Z',shade)
        angular_eye(104,73,-1,bright);angular_eye(136,73,1,bright)
    if head in ('cap','bandana','devil','boltmask'):
        path('M87 82 87 51 Q93 28 120 26 Q147 28 153 51 L153 82 141 94 135 85 128 85 120 75 112 85 105 85 98 94Z',suit)
        angular_eye(104,72,-1);angular_eye(136,72,1)
        if head=='devil':
            path('M91 49 97 23 106 41 M149 49 143 23 134 41',suit)
        if head=='cap': path('M120 34 111 49 H116 L120 41 124 49 H129Z',bright,INK,1)
        if head=='boltmask': path('M120 29 113 47 122 44 116 60 132 40 124 42Z',bright)
    if head=='lowerface':
        path('M91 83 120 93 149 83 145 105 120 121 95 105Z',suit)
    if head in ('panther','jaguar','spider','deadpool','balaclava','wolf'):
        color=suit if head!='wolf' else hair_ink
        path('M87 52 Q90 29 120 27 Q150 29 153 52 L153 91 142 109 120 121 98 109 87 91Z',color)
        path('M120 28 146 38 151 65 147 91 129 114 120 120Z',shade,'none',0)
        if head in ('panther','jaguar','wolf'):
            path('M88 53 86 25 106 37 120 30 134 37 154 25 152 53Z',color)
        if head=='deadpool':
            ellipse(104,76,14,21,INK,'none',0);ellipse(136,76,14,21,INK,'none',0)
        if head=='spider':
            for x in (91,103,120,137,149):line(f'M120 76 L{x} 38 M120 76 L{x} 111',shade,1.2)
            for r in (19,32,44):ellipse(120,76,r,r*.78,'none',shade,1)
            path('M91 61 116 77 108 91 94 86Z','#f6ebe0',INK,3)
            path('M149 61 124 77 132 91 146 86Z','#f6ebe0',INK,3)
        elif head=='wolf':
            angular_eye(104,72,-1,bright);angular_eye(136,72,1,bright)
            path('M100 90 120 82 140 90 132 107 120 112 108 107Z',skin)
            path('M112 90 128 90 120 97Z',INK)
        else:
            angular_eye(104,72,-1);angular_eye(136,72,1)
            if head in ('panther','jaguar'):
                line('M120 34 120 57 M93 52 109 63 M147 52 131 63 M96 96 108 103 120 106 132 103 144 96',accent,2)
                for x in (102,110,130,138):circle(x,94,1.9,accent,'none',0)
    if head in ('iron','irongray','ironblue','ant','wasp','ghost','starlord','vulture','ultron','silver','kang','goblin','skullhelm','bonehelm'):
        metal = accent if head not in ('silver','ultron','ghost','bonehelm','skullhelm') else mix(skin,'#e5e3dc',.3)
        path('M85 49 98 29 142 29 155 49 155 87 145 108 120 123 95 108 85 87Z',suit)
        path('M97 42 113 36 127 36 143 42 144 70 137 78 140 101 120 115 100 101 103 78 96 70Z',metal)
        path('M120 37 140 42 143 70 135 79 138 100 120 115Z',mix(metal,INK,.2),'none',0)
        line('M100 94 112 97 H128 L140 94',INK,2.2)
        if head in ('iron','irongray','ironblue','ultron','kang','silver'):
            angular_eye(105,67,1,'#b7f2ef' if head!='ultron' else '#ea6159');angular_eye(135,67,-1,'#b7f2ef' if head!='ultron' else '#ea6159')
            line('M88 61 90 87 M152 61 150 87',accent,3)
        elif head in ('ant','wasp','starlord','vulture'):
            ellipse(103,70,12,14,shade);ellipse(137,70,12,14,shade)
            ellipse(103,70,7,8,'#b64f40' if head in ('ant','starlord') else bright)
            ellipse(137,70,7,8,'#b64f40' if head in ('ant','starlord') else bright)
            path('M111 79 129 79 134 102 120 109 106 102Z',shade)
            line('M116 90 H124 M116 95 H124',accent,1.4)
            if head=='wasp':line('M98 39 91 14 M142 39 149 14',shade,4)
        elif head in ('ghost','skullhelm','bonehelm'):
            ellipse(104,72,12,11,shade);ellipse(136,72,12,11,shade)
            path('M120 81 113 91 H127Z',shade)
            for x in range(108,134,6):line(f'M{x} 97 V105',shade,1.7)
        elif head=='goblin':
            path('M85 49 80 26 103 39 120 21 137 39 160 26 155 49Z',suit)
            angular_eye(104,70,-1,'#e8b856');angular_eye(136,70,1,'#e8b856')
            path('M99 93 120 104 141 93 133 112 108 112Z',shade)
    if head in ('crown','horns','firehorn','hela','thorhelm','heimhelm','galactus','wolverine'):
        if head in ('horns','firehorn','hela','galactus'):
            path('M88 56 87 31 78 8 96 21 110 39 120 30 130 39 144 21 162 8 153 31 152 56 138 47 120 45 102 47Z',accent)
            if head=='hela':
                path('M90 49 73 36 59 8 83 26 99 41 106 12 120 36 134 12 141 41 157 26 181 8 167 36 150 49Z',shade)
            if head=='galactus':
                path('M90 58 72 42 73 16 90 24 105 42 120 25 135 42 150 24 167 16 168 42 150 58 143 91 132 103 132 56 120 47 108 56 108 103 97 91Z',suit)
            if head=='firehorn':
                path('M90 53 77 20 90 30 95 6 108 38 120 20 132 38 145 6 150 30 163 20 150 53 120 42Z',bright)
                angular_eye(105,71,-1,'#fff2c3');angular_eye(135,71,1,'#fff2c3')
        elif head=='wolverine':
            path('M87 84 77 31 94 43 107 62 133 62 146 43 163 31 153 84 139 94 130 75 110 75 101 94Z',INK)
            path('M100 31 Q120 23 140 31 L132 60 120 70 108 60Z',suit)
            angular_eye(105,70,-1);angular_eye(135,70,1)
        else:
            path('M87 55 89 33 104 42 120 23 136 42 151 33 153 55 140 48 120 60 100 48Z',accent)
            if head=='thorhelm':
                path('M90 47 73 18 79 61 90 73 M150 47 167 18 161 61 150 73',bright)
    if head in ('hood','moon','orb'):
        if head=='orb':
            circle(120,70,47,'#a8bcd2',INK,2.8)
            circle(120,70,40,'#c4cddc','#dee8e8',1.5)
            path('M88 68 Q104 33 133 40 Q159 49 151 80 Q128 105 93 88Z','#a8a7c5','none')
            path('M89 59 Q98 43 116 39','none','#f7f5ed',5)
            line('M86 88 Q120 106 154 88','#8294ad',2)
        else:
            path('M76 99 83 49 Q92 21 120 21 Q148 21 157 49 L164 99 148 115 141 91 145 53 120 39 95 53 99 91 92 115Z',shade)
            if head=='moon':
                path('M96 54 120 39 144 54 144 91 120 117 96 91Z',suit)
                angular_eye(105,72,-1);angular_eye(135,72,1)
                path('M124 42 A10 10 0 1 0 130 55 Q114 57 124 42Z',accent,'none')
    if head in ('fin','antenna','vision','cyborg'):
        if head=='fin':
            path('M116 34 113 12 123 5 133 34 126 39Z',accent)
        if head=='antenna':
            line('M107 35 Q98 10 87 15 M133 35 Q142 10 153 15',hair_ink,3)
            circle(87,15,4,skin);circle(153,15,4,skin)
        if head=='vision':
            path('M92 61 98 40 120 30 142 40 148 61 137 55 120 50 103 55Z',mix(skin,INK,.4))
            path('M120 41 126 48 120 56 114 48Z','#e9c56c')
        if head=='cyborg':
            path('M120 31 144 39 152 61 146 91 139 108 120 120 128 90 123 76 132 55Z',metal if 'metal' in locals() else accent,INK,1.5)
            angular_eye(136,72,1,'#d5ecf0');line('M136 92 145 91 M128 106 136 102',shade,2)
    # Unusual species and heads, each with its own silhouette.
    if head in ('dog','raccoon','birdskull','lizard','croc','skull','rock','tree','swamp','deviant','celestial','flamehead','cloud','clock'):
        if head in ('dog','raccoon'):
            path('M89 57 77 33 91 28 107 45 133 45 149 28 163 33 151 57 153 90 140 109 120 116 100 109 87 90Z',hair_ink if head=='raccoon' else skin)
            path('M91 57 105 47 120 52 135 47 149 57 148 79 138 96 120 109 102 96 92 79Z','#dfc9ae' if head=='raccoon' else skin)
            if head=='raccoon':
                path('M91 67 113 64 119 75 109 90 94 83Z',INK);path('M149 67 127 64 121 75 131 90 146 83Z',INK)
            eye(105,74);eye(135,74)
            ellipse(120,92,16,11,'#d7bd98');path('M112 86 H128 L120 95Z',INK)
            line('M120 95 V99 M110 99 Q120 105 130 99',INK,1.5)
            if head=='dog':circle(120,72,44,'none','#e8e0d0',3)
        if head in ('lizard','croc','birdskull'):
            tone='#dfd4b9' if head=='birdskull' else skin
            path('M87 53 99 31 141 31 153 53 153 85 143 96 135 109 120 126 105 109 97 96 87 85Z',tone)
            angular_eye(105,65,-1,'#e4d99f');angular_eye(135,65,1,'#e4d99f')
            path('M102 81 120 75 138 81 135 102 120 126 105 102Z',shadow if head!='birdskull' else '#b6ac99')
            if head=='birdskull':
                path('M106 81 120 73 134 81 128 106 120 130 112 106Z',tone)
                ellipse(104,68,11,9,INK);ellipse(136,68,11,9,INK)
            else:
                line('M105 100 Q120 105 135 100',INK,2)
                for x in (109,115,125,131):path(f'M{x} 101 l3 0 -1 5Z','#dfd4b9',INK,.6)
                for x,y in [(97,54),(143,54),(111,43),(128,43),(120,58)]:circle(x,y,3,shadow,'none',0)
        if head=='skull':
            path('M87 51 99 32 141 32 153 51 151 82 141 92 137 109 120 119 103 109 99 92 89 82Z',skin)
            ellipse(104,70,12,9,INK);ellipse(136,70,12,9,INK)
            path('M120 78 113 91 H127Z',INK)
            rect(108,99,24,9,shadow)
            for x in range(111,131,5):line(f'M{x} 99 V108',INK,1)
        if head in ('rock','tree','swamp','deviant'):
            if head=='rock':
                path('M84 54 93 33 107 27 131 28 151 34 158 54 155 91 137 114 120 120 103 114 85 89Z',skin)
                for d in ['M91 48 110 43 116 30','M110 43 125 58 150 48','M87 74 106 69 121 82 151 72','M106 69 110 43','M121 82 119 101 135 114','M91 92 107 97 119 101','M137 58 145 89 155 91']:line(d,shadow,2)
            elif head=='tree':
                path('M87 58 82 23 96 32 99 13 114 30 124 12 135 30 149 17 152 37 160 26 153 60 151 95 136 114 120 122 103 114 89 94Z',skin)
                for d in ['M93 37 102 62 96 93 110 112','M115 31 110 57 125 79 117 118','M136 32 129 60 146 88 137 111']:line(d,shadow,3)
            elif head=='swamp':
                path('M83 59 Q99 23 120 30 Q141 23 157 59 L154 90 143 92 139 116 130 94 120 126 110 94 101 116 97 92 86 90Z',skin)
                line('M92 48 111 62 122 46 144 59 M99 83 116 90 M141 83 124 90',shadow,3)
            else:
                path('M83 56 98 32 120 24 142 32 157 56 152 98 140 108 120 124 100 108 88 98Z',skin)
                line('M96 41 110 59 120 48 130 59 144 41 M93 88 111 96 120 111 129 96 147 88',accent,3)
            angular_eye(105,72,-1,'#f6d2a3' if head!='swamp' else '#e56447');angular_eye(135,72,1,'#f6d2a3' if head!='swamp' else '#e56447')
            if head!='swamp': line('M107 101 120 104 133 101',INK,2)
        if head=='celestial':
            path('M82 51 99 27 141 27 158 51 158 93 143 111 120 125 97 111 82 93Z',suit)
            for y in (59,79,99):
                for x in (105,135):circle(x,y,8,bright,shade,3)
            line('M120 30 V123 M84 82 H95 M145 82 H156',accent,3)
        if head=='flamehead':
            path('M86 90 77 58 93 69 86 34 108 49 120 14 132 49 154 34 147 69 163 58 154 90 138 115 120 123 102 115Z',accent)
            path('M102 91 96 61 111 73 120 37 129 73 144 61 138 91 130 112 120 119 110 112Z',bright,'none',0)
            angular_eye(105,77,-1,'#fff5d3');angular_eye(135,77,1,'#fff5d3');line('M108 101 120 107 132 101',shade,2)
        if head=='cloud':
            for x,y,r in [(90,91,36),(150,91,36),(110,55,38),(140,56,36),(120,101,39)]:
                circle(x,y,r,shade,'none',0)
            path('M80 76 101 82 111 73 106 91 89 89Z',bright,'none')
            path('M160 76 139 82 129 73 134 91 151 89Z',bright,'none')
            line('M100 106 Q120 119 140 106',accent,2.3)
        if head=='clock':
            circle(120,78,52,accent,INK,3);circle(120,78,45,'#efca86','#9a572c',2)
            for x,y in [(120,37),(161,78),(120,119),(79,78)]:circle(x,y,2.5,INK,'none',0)
            line('M120 78 120 51 M120 78 145 87',INK,3)
            ellipse(106,81,4,6,INK,'none',0);ellipse(134,81,4,6,INK,'none',0)
            line('M109 98 Q120 109 131 98',INK,2.8)
    # Subtle print-highlight finish, no rarity tokens or score labels.
    line('M19 171 H221','#bb9875',1)
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 180" role="img" aria-label="'+escape(name, {'"':'&quot;'})+' illustrated portrait">'+''.join(items)+'</svg>\n'

def main():
    records = [r for f in ('characters.json','villains.json') for r in json.loads((ROOT/'data'/f).read_text())]
    designs = [line.split('|') for line in (ROOT/'art'/'portrait-designs.txt').read_text().splitlines() if line and not line.startswith('#')]
    by_id = {d[0]:d for d in designs}
    assert len(designs)==len(by_id)==len(records)==155
    assert set(by_id)=={r['id'] for r in records}
    OUT.mkdir(parents=True,exist_ok=True)
    for record in records:
        (OUT/(record['id']+'.svg')).write_text(draw(by_id[record['id']],record['name']))
    print(f'Generated {len(records)} original SVG portraits.')

if __name__=='__main__': main()
