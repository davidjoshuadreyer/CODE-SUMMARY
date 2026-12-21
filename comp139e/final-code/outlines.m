% Draw an arrow, rotate it, then shift it to the right.
% Each column is [x; y; 1]. Repeat the first to close.
P = [0 2  2 4 2 2 0 0;
     0 0 -1 1 3 2 2 0;
     1 1  1 1 1 1 1 1];

a = pi/2;  % Counterclockwise about the origin
R = [cos(a) -sin(a) 0;
     sin(a)  cos(a) 0;
          0       0 1];
dx = 8;
dy = 0;
T = [1 0 dx;
     0 1 dy;
     0 0  1];

% Read right to left. For a shift alone, use Q = T*P.
Q = T*R*P;
% Check the arrow tip: (4,1) becomes (-1,4), then (7,4).
figure
plot(P(1,:),P(2,:),'b-o','LineWidth',2)
hold on
plot(Q(1,:),Q(2,:),'r--s','LineWidth',2)
hold off
axis equal
axis([-1 10 -2 5])
grid on
xlabel('x')
ylabel('y')
title('Rotate 90 degrees, then shift 8 units right')
