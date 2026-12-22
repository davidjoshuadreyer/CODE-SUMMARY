P = [0 4 4 2 0 0;
     0 0 2 4 2 0;
     1 1 1 1 1 1];
T = [1 0 5;
     0 1 1;
     0 0 1];
Q = T*P;
figure
plot(P(1,:),P(2,:),'b-o','LineWidth',2)
hold on
plot(Q(1,:),Q(2,:),'r--s','LineWidth',2)
hold off
axis equal
axis([-1 10 -1 6])
grid on
