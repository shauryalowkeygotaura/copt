import sys
def main():
    yap=sys.stdin.buffer.read().split()
    k=0
    t=int(yap[k]);k+=1
    bag=[]
    for _ in range(t):
        n=int(yap[k]);k+=1
        gng=list(map(int,yap[k:k+n]));k+=n
        rizz=0
        for x in gng:rizz|=x
        cook=0
        ws=0
        for x in gng:
            cook|=x
            if cook==rizz:
                ws+=1
                cook=0
        bag.append(str(n-ws))
    sys.stdout.write("\n".join(bag)+"\n")
main()
