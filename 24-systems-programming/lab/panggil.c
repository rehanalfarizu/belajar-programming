#include <stdint.h>
#include <stdio.h>

extern uint32_t akademi_scale_v1(uint32_t value, uint32_t factor);

int main(void) {
    if (akademi_scale_v1(3, 4) != 12 || akademi_scale_v1(UINT32_MAX, 2) != UINT32_MAX) {
        return 1;
    }
    puts("ABI sesuai");
    return 0;
}
