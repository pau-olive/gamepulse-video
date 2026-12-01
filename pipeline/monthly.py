# Calcula las series mensuales que se usaron para dibujar los gráficos animados de las escenas.
# Los CSV son el dataset sintético de la práctica (GamePulse_Dataset), que no se incluye en el repo;
# el resultado ya calculado está en datos/monthly.json.
# Uso: python pipeline/monthly.py <carpeta_csv> datos/monthly.json
import csv, json, sys, collections as C
D=sys.argv[1]
def rd(n): return list(csv.DictReader(open(f"{D}/{n}.csv",encoding="utf-8-sig")))
ses=rd("FactSesiones"); com=rd("FactCompras"); sop=rd("FactSoporte"); reg={r["region_id"]:r for r in rd("DimRegiones")}
plat={r["plataforma_id"]:r["plataforma"] for r in rd("DimPlataformas")}
M=lambda f:f[:7]
act=C.defaultdict(set); ns=C.Counter(); cr=C.Counter(); crpc=C.Counter(); npc=C.Counter()
lat_l=C.defaultdict(list); off=C.Counter()
for s in ses:
    m=M(s["fecha"]); act[m].add(s["jugador_id"]); ns[m]+=1; cr[m]+=int(s["crash"])
    if plat[s["plataforma_id"]]=="PC": npc[m]+=1; crpc[m]+=int(s["crash"])
    r=reg[s["region_id"]]
    if r["region"]=="LATAM": lat_l[m].append(float(s["latencia_media_ms"]))
    if float(s["latencia_media_ms"])>float(r["latencia_objetivo_ms"]): off[m]+=1
net=C.Counter(); buyers=C.defaultdict(set)
for c in com:
    m=M(c["fecha"]); net[m]+=float(c["importe_neto_eur"])-float(c["importe_reembolsado_eur"]); buyers[m].add(c["jugador_id"])
tk=C.Counter(M(t["fecha"]) for t in sop)
out=[]
for m in sorted(ns):
    out.append(dict(m=m, activos=len(act[m]), ingresos=round(net[m]), conv=round(100*len(buyers[m]&act[m] if False else buyers[m])/len(act[m]),2),
        crash=round(100*cr[m]/ns[m],2), crash_pc=round(100*crpc[m]/npc[m],2), lat_latam=round(sum(lat_l[m])/len(lat_l[m]),1),
        fuera=round(100*off[m]/ns[m],1), tickets1000=round(1000*tk[m]/ns[m],1), sesiones=ns[m]))
for o in out: print(o)
json.dump(out,open(sys.argv[2],"w"),indent=1)
