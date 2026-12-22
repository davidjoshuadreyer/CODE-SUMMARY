x = 0:pi/2:2*pi;
y = 2*cos(x);
z = sin(x);

figure
subplot(2,1,1)
plot(x,y,'b-o')
hold on
plot(x,z,'r--s')
hold off
grid on

subplot(2,1,2)
bar(x,y.^2)
grid on
