/*
 * strtod as macOS libc does it: errno is left alone when nothing converts. musl sets EINVAL there, and ngspice treats
 * any errno after strtod as fatal while it reads a .model line (inpgmod.c), so a parameter it does not know, which the
 * native library only warns about ("unrecognized parameter ... - ignored"), would stop the WebAssembly build.
 * Linked with -Wl,--wrap=strtod (build.sh).
 */
#include <errno.h>
#include <stdlib.h>

double __real_strtod(const char *s, char **end);

double __wrap_strtod(const char *s, char **end)
{
    int saved = errno;
    char *stop;
    double value = __real_strtod(s, &stop);

    if (stop == s)
        errno = saved;
    if (end)
        *end = stop;
    return value;
}
