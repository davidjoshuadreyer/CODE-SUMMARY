x = [0 6 6 0 0];
y = [0 0 4 4 0];
figure
plot(x,y,'b-')
hold on
plot([0 3 6 0],[4 7 4 4],'r-')
t = linspace(0,2*pi,101);
plot(3+cos(t),2+sin(t),'k-')
hold off
axis equal
axis([-1 7 -1 8])
grid on
xlabel('x')
ylabel('y')
title('House with a circular window')
