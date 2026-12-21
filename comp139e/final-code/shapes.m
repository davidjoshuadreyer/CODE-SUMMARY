% Draw each outline separately to avoid extra diagonals.
% Match each x value with the y value below it.
wallX = [0 6 6 0 0];
wallY = [0 0 4 4 0];
roofX = [0 3 6 0];
roofY = [4 7 4 4];

% Sweep a full turn around the window centre (cx,cy).
cx = 3;
cy = 2;
r = 1;
t = linspace(0,2*pi,101);
windowX = cx + r*cos(t);
windowY = cy + r*sin(t);

figure
plot(wallX,wallY,'b-','LineWidth',2)
hold on
plot(roofX,roofY,'r-','LineWidth',2)
plot(windowX,windowY,'k-','LineWidth',2)
hold off
% Equal unit lengths keep the window circular.
axis equal
axis([-1 7 -1 8])
grid on
xlabel('x')
ylabel('y')
title('House with a circular window')
